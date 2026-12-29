import { expect, test as base } from "@playwright/test";
import { routes } from "../content-files";

const isExternal = (url: string) => {
  const { protocol, hostname } = new URL(url);
  return /^https?:$/.test(protocol) && !["localhost", "127.0.0.1"].includes(hostname);
};

/** Blocks the network beyond localhost and collects console and page errors. */
const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ context, page }, use) => {
      await context.route(
        (url) => isExternal(url.href),
        (route) => route.abort()
      );

      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() !== "error") return;
        const { url } = message.location();
        // Only the browser's own report of a request that was blocked above.
        const blocked =
          message.text().startsWith("Failed to load resource: net::ERR_FAILED") &&
          url !== "" &&
          isExternal(url);
        if (!blocked) errors.push(`${message.text()} (${url})`);
      });
      page.on("pageerror", (error) => errors.push(`Uncaught: ${error.message}`));

      await use(errors);
    },
    { auto: true },
  ],
});

for (const route of routes()) {
  test(`${route} loads cleanly without horizontal scroll`, async ({ page, errors }) => {
    const response = await page.goto(route, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("main")).toBeVisible();

    // Bring lazy images and frames into view so their failures are reported too.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForLoadState("networkidle");

    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect.soft(scrollWidth, "page scrolls horizontally").toBeLessThanOrEqual(clientWidth);
    expect(errors).toEqual([]);
  });
}

test("tabs navigate between sections", async ({ page, errors }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });

  for (const [name, path] of [
    ["about", "/aboutme"],
    ["projects", "/projects"],
    ["blog", "/blog"],
    ["Home", "/"],
  ]) {
    const tab = nav.getByRole("link", { name, exact: true });
    await tab.click();
    await expect(page).toHaveURL(path);
    await expect(tab).toHaveAttribute("aria-current", "page");
    await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  }

  expect(errors).toEqual([]);
});
