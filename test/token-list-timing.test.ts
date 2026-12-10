// Suzan msg 291 / Trillian's find during the handoff audit: TokenList.vue reads
// getComputedStyle(document.documentElement) after `watch(..., { flush: "post" }) +
// await nextTick()`. nextTick resolves on a microtask. @unhead/vue (see
// reference_unhead_dom_patch_is_macrotask memory / test/theme.test.ts's own fix)
// writes the real data-theme/data-corners attribute via a genuine
// setTimeout(fn, 0) -- a macrotask. Per the JS event loop, ALL pending microtasks
// (including nextTick's own resolution) drain before the next macrotask runs, so
// refresh() can run before the attribute it reads has actually changed.
//
// happy-dom in this test environment does not apply the project's real tokens.css
// cascade at all (verified separately: getComputedStyle returns "" for a real custom
// property here regardless of data-theme). So this test does not assert on an actual
// resolved color. Instead it mocks window.getComputedStyle to report a value keyed
// directly off the LIVE data-theme attribute at call-time -- this still exercises the
// real, unmocked scheduling (real useTheme/useHead/unhead, real nextTick, real
// setTimeout(0)) and asks the one question that matters: when TokenList reads the
// DOM, has the DOM it reads actually caught up with the click yet.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mountSuspended } from "@nuxt/test-utils/runtime";
import { flushPromises } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import SegmentedControl from "../components/SegmentedControl.vue";
import TokenList from "../components/TokenList.vue";

const LIGHT_MARKER = "MARKER-LIGHT-BG";
const DARK_MARKER = "MARKER-DARK-BG";

beforeEach(() => {
  localStorage.clear();
  document.documentElement.setAttribute("data-theme", "light");
  document.documentElement.setAttribute("data-style", "hybrid");
  vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element) => {
    const theme = document.documentElement.getAttribute("data-theme");
    return {
      getPropertyValue: (name: string) =>
        name === "--color-bg-default" ? (theme === "dark" ? DARK_MARKER : LIGHT_MARKER) : "",
    } as unknown as CSSStyleDeclaration;
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

async function waitForTokenValue(wrapper: { text: () => string }, value: string, timeoutMs = 1000) {
  const start = Date.now();
  while (!wrapper.text().includes(value)) {
    if (Date.now() - start > timeoutMs) {
      throw new Error(`timed out waiting for the rendered token list to show "${value}", got: ${wrapper.text()}`);
    }
    await flushPromises();
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
}

const Harness = defineComponent({
  setup() {
    const { theme, setTheme } = useTheme();
    return { theme, setTheme };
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
      h(TokenList),
    ]);
  },
});

describe("TokenList re-reads tokens only after the real attribute write lands (Suzan msg 291)", () => {
  it("shows the dark-theme token value after clicking 'Sötét', not a stale light value", async () => {
    const wrapper = await mountSuspended(Harness);
    expect(wrapper.text()).toContain(LIGHT_MARKER);

    const darkButton = wrapper.findAll("button").find((b) => b.text() === "Sötét")!;
    await darkButton.trigger("click");

    await waitForTokenValue(wrapper, DARK_MARKER);
    expect(wrapper.text()).toContain(DARK_MARKER);
    expect(wrapper.text()).not.toContain(LIGHT_MARKER);
  });
});
