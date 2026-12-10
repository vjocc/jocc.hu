// Suzan msg 299, found with a real browser (Jocc installed the missing Playwright
// system packages): with an English-preferring browser, loading "/" silently
// redirected to "/en" -- @nuxtjs/i18n's `detectBrowserLanguage` is on by default
// (redirectOn: "root"). This is exactly the kind of bug neither curl nor static
// analysis can see: the redirect is client-side JS reading navigator.language, not
// anything the server-rendered HTML or an SSR-only request shows. It stayed live for
// a week because every previous check in this project was curl or happy-dom, never a
// real browser navigating with a real locale.
//
// This test proves the actual BEHAVIOR Suzan asked for, not the config value: with an
// English-preferring browser, the root URL stays the root URL. It needs a real build,
// a real running server and a real browser (Playwright), not happy-dom -- there is no
// client-side redirect to observe without an actual client. Separate file from the
// fast happy-dom suite on purpose: this one builds and boots a real server, so it's
// slow (closer to a minute) and meant to be run deliberately, not on every save.
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { execSync } from "node:child_process";
import { spawn, type ChildProcess } from "node:child_process";
import { chromium, type Browser } from "playwright";

const PORT = 4877;
const BASE_URL = `http://localhost:${PORT}`;

let server: ChildProcess;
let browser: Browser;

async function waitForServer(timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(BASE_URL + "/");
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`server on ${BASE_URL} never came up within ${timeoutMs}ms`);
}

beforeAll(async () => {
  execSync("npx nuxt build", { cwd: process.cwd(), stdio: "pipe" });
  server = spawn("node", [".output/server/index.mjs"], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(PORT) },
    stdio: "pipe",
  });
  await waitForServer();
  browser = await chromium.launch();
}, 180_000);

afterAll(async () => {
  await browser?.close();
  server?.kill();
});

describe("locale routing never auto-redirects on a real browser (Suzan msg 299)", () => {
  it("an English-preferring browser loading / stays on /, not /en", async () => {
    const context = await browser.newContext({
      locale: "en-US",
      extraHTTPHeaders: { "Accept-Language": "en-US,en;q=0.9" },
    });
    const page = await context.newPage();

    await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
    // Give any client-side redirect logic a moment to fire, if it was going to.
    await page.waitForTimeout(500);

    expect(page.url()).toBe(BASE_URL + "/");
    // And it's actually the Hungarian content, not the English placeholder text --
    // confirms we're really looking at the default locale, not just the right URL.
    expect(await page.title()).not.toContain("[EN:");

    await context.close();
  });

  it("a Hungarian-preferring browser loading / also stays on /", async () => {
    const context = await browser.newContext({
      locale: "hu-HU",
      extraHTTPHeaders: { "Accept-Language": "hu-HU,hu;q=0.9" },
    });
    const page = await context.newPage();

    await page.goto(BASE_URL + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);

    expect(page.url()).toBe(BASE_URL + "/");

    await context.close();
  });

  it("explicitly navigating to /en still works -- this disables auto-redirect, not the /en route", async () => {
    const context = await browser.newContext({
      locale: "en-US",
      extraHTTPHeaders: { "Accept-Language": "en-US,en;q=0.9" },
    });
    const page = await context.newPage();

    await page.goto(BASE_URL + "/en", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);

    expect(page.url()).toBe(BASE_URL + "/en");

    await context.close();
  });
});
