// Suzan msg 281: no Playwright/Chromium on this box. This is a DOM-level test
// (happy-dom, via @nuxt/test-utils + vitest), not a browser test -- it proves the
// criterion Suzan actually asked for: clicking the toggle really changes
// data-theme/data-style on the root <html> element, the value is written to
// localStorage, and a fresh load restores it. It does NOT cover actual visual
// appearance (colors, layout, whether the toggle looks right) -- that still needs a
// human or a real browser, and is explicitly out of scope here.
// data-corners -> data-style per msg 294/T1 (corners retired, folded into style).
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mountSuspended } from "@nuxt/test-utils/runtime";
import { flushPromises } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import SegmentedControl from "../components/SegmentedControl.vue";
import { THEME_INIT_SCRIPT } from "../utils/themeInitScript";

// Suzan msg 287: the earlier "two flushPromises()" fix was wrong -- it waited for a
// fixed number of ticks instead of the actual mechanism, which is why it came back
// flaky. unhead (@unhead/vue/client, see node_modules/@unhead/vue/dist/client.mjs)
// patches the root <html> attributes via createDebouncedFn(render, (fn) =>
// setTimeout(fn, 0)) -- a REAL macrotask timer, not a microtask. flushPromises() only
// drains microtasks, so no number of flushes can deterministically guarantee the DOM
// patch already ran; it only "worked" when something else happened to burn a real
// timer tick first. This waits for the actual condition (the attribute reaching the
// expected value), backed by real timer ticks, bounded so a genuine regression still
// fails loudly instead of hanging.
async function waitForAttr(name: string, value: string, timeoutMs = 1000) {
  const start = Date.now();
  while (document.documentElement.getAttribute(name) !== value) {
    if (Date.now() - start > timeoutMs) {
      throw new Error(
        `timed out waiting for <html ${name}="${value}">, got "${document.documentElement.getAttribute(name)}"`,
      );
    }
    await flushPromises();
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.setAttribute("data-theme", "light");
  document.documentElement.setAttribute("data-style", "hybrid");
});

afterEach(() => {
  localStorage.clear();
});

describe("THEME_INIT_SCRIPT (the pre-paint <head> script, docs/DEVIATIONS.md #2)", () => {
  // Runs the EXACT string nuxt.config.ts injects into <head> -- imported from
  // utils/themeInitScript.ts, not retyped, so this test can't silently drift from
  // what's actually deployed.
  function runInitScript() {
    // eslint-disable-next-line no-eval
    eval(THEME_INIT_SCRIPT);
  }

  it("leaves the SSR default (light/hybrid) alone when nothing is stored", () => {
    runInitScript();
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(document.documentElement.getAttribute("data-style")).toBe("hybrid");
  });

  it("restores a previously-saved dark/modern preference onto the root element", () => {
    localStorage.setItem("jocc-theme", "dark");
    localStorage.setItem("jocc-style", "modern");

    runInitScript();

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(document.documentElement.getAttribute("data-style")).toBe("modern");
  });

  it("also updates the theme-color meta tag for a restored dark preference", () => {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    meta.setAttribute("content", "#f4f4f1");
    document.head.appendChild(meta);
    localStorage.setItem("jocc-theme", "dark");

    runInitScript();

    expect(meta.getAttribute("content")).toBe("#0e0f11");
    document.head.removeChild(meta);
  });

  it("updates the theme-color meta using the CURRENT style, not always hybrid", () => {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    meta.setAttribute("content", "#faf8f4");
    document.head.appendChild(meta);
    document.documentElement.setAttribute("data-style", "modern");
    localStorage.setItem("jocc-theme", "dark");

    runInitScript();

    expect(meta.getAttribute("content")).toBe("#141412");
    document.head.removeChild(meta);
  });

  it("never throws even when localStorage/document access fails", () => {
    // Same guarantee as the reference's own try/catch: a private-browsing visitor
    // gets no persistence, never a broken page.
    const original = localStorage.getItem;
    localStorage.getItem = () => {
      throw new Error("blocked");
    };
    expect(() => runInitScript()).not.toThrow();
    localStorage.getItem = original;
  });
});

describe("useTheme composable, driven by a real click (Suzan msg 281)", () => {
  const Harness = defineComponent({
    setup() {
      const { theme, style, setTheme, setStyle } = useTheme();
      return { theme, style, setTheme, setStyle };
    },
    render() {
      return h("div", [
        h(SegmentedControl, {
          label: "Téma",
          labelId: "lbl-theme",
          modelValue: this.theme,
          options: [
            { value: "light", text: "Világos" },
            { value: "dark", text: "Sötét" },
          ],
          "onUpdate:modelValue": (v: string) => this.setTheme(v as "light" | "dark"),
        }),
        h(SegmentedControl, {
          label: "Stílus",
          labelId: "lbl-style",
          modelValue: this.style,
          options: [
            { value: "hybrid", text: "Hybrid" },
            { value: "modern", text: "Modern" },
            { value: "brutalist", text: "Brutalist" },
          ],
          "onUpdate:modelValue": (v: string) => this.setStyle(v as "hybrid" | "modern" | "brutalist"),
        }),
      ]);
    },
  });

  it("a real click on 'Sötét' sets data-theme=dark on <html> AND persists it to localStorage", async () => {
    const wrapper = await mountSuspended(Harness);
    const darkButton = wrapper.findAll("button").find((b) => b.text() === "Sötét")!;

    await darkButton.trigger("click");
    await waitForAttr("data-theme", "dark");

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(localStorage.getItem("jocc-theme")).toBe("dark");
  });

  it("a real click on 'Modern' sets data-style=modern on <html> AND persists it", async () => {
    const wrapper = await mountSuspended(Harness);
    const modernButton = wrapper.findAll("button").find((b) => b.text() === "Modern")!;

    await modernButton.trigger("click");
    await waitForAttr("data-style", "modern");

    expect(document.documentElement.getAttribute("data-style")).toBe("modern");
    expect(localStorage.getItem("jocc-style")).toBe("modern");
  });

  it("clicking back to 'Világos' after 'Sötét' flips the root attribute back", async () => {
    const wrapper = await mountSuspended(Harness);
    const darkButton = wrapper.findAll("button").find((b) => b.text() === "Sötét")!;
    const lightButton = wrapper.findAll("button").find((b) => b.text() === "Világos")!;

    await darkButton.trigger("click");
    await waitForAttr("data-theme", "dark");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

    await lightButton.trigger("click");
    await waitForAttr("data-theme", "light");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(localStorage.getItem("jocc-theme")).toBe("light");
  });
});

describe("full round trip: click, then simulate a fresh load (init script re-runs)", () => {
  it("a theme chosen by clicking survives a simulated reload", async () => {
    const wrapper = await mountSuspended(
      defineComponent({
        setup() {
          const { setTheme } = useTheme();
          return { setTheme };
        },
        render() {
          return h("button", { onClick: () => this.setTheme("dark") }, "toggle");
        },
      }),
    );

    await wrapper.find("button").trigger("click");
    expect(localStorage.getItem("jocc-theme")).toBe("dark");

    // Simulate a fresh page load: the SSR default is re-applied first (as it always
    // is on a real new request), THEN the init script runs against whatever is now in
    // localStorage -- exactly the sequence a real reload produces.
    document.documentElement.setAttribute("data-theme", "light");
    // eslint-disable-next-line no-eval
    eval(THEME_INIT_SCRIPT);

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });
});
