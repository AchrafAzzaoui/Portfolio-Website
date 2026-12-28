import { expect, test } from "@playwright/test";

const fixtureOrigin = "http://127.0.0.1:48173";
const article = "/writing/detail-article";
const work = "/work/detail-project";

test.beforeEach(async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
});

test("renders validated writing and project details without publishing fixtures", async ({ page, request }) => {
  expect((await request.get(article)).status()).toBe(404);
  expect((await request.get(work)).status()).toBe(404);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("detail-article");

  await page.goto(`${fixtureOrigin}${work}`);
  await expect(page.getByRole("heading", { name: "Reading layout test project", level: 1 })).toBeVisible();
  await expect(page.getByText("Project overview", { exact: true })).toBeVisible();
  await expect(page.getByText("Frontend engineer", { exact: true })).toBeVisible();
  await expect(page.getByText("React, TypeScript", { exact: true })).toBeVisible();
  await expect(page.locator("figure figcaption")).toHaveText("The hero caption comes from validated front matter.");
  const source = page.getByRole("link", { name: "Portfolio source" });
  await expect(source).toHaveAttribute("href", /^https:\/\/github\.com\//);
  await expect(source).toHaveAttribute("target", "_blank");
  await expect(source).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByRole("navigation", { name: "On this page" })).toHaveCount(0);

  await page.getByRole("link", { name: "A field guide to the reading layout" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}${article}`);
  await expect(page.getByRole("heading", { name: "A field guide to the reading layout", level: 1 })).toBeVisible();
  await expect(page.getByRole("list", { name: "Subjects" })).toHaveText(/EngineeringAI/);
  await expect(page.locator("time[datetime='2026-03-05']")).toHaveText("March 2026");
  await expect(page.locator("time[datetime='2026-11']")).toHaveText("November 2026");
  await expect(page.locator("figure figcaption")).toHaveText("The image title is rendered as this figure caption.");
  await expect(page.getByRole("img", { name: "Portrait used by the portfolio" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Code block" })).toContainText("const preview");
  await expect(page.getByRole("table").getByRole("columnheader")).toHaveCount(3);

  const reference = page.locator("[data-footnote-ref]");
  await reference.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByText("Reading measure is the width", { exact: false })).toBeInViewport();
  await expect(page.locator("#user-content-fn-measure")).toBeFocused();
  await page.locator("[data-footnote-backref]").click();
  await expect(reference).toBeFocused();
  await expect(reference).toBeInViewport();
  await page.getByRole("link", { name: /SignLingo/ }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/work/signlingo`);
  await expect(page.getByRole("navigation", { name: "On this page" })).toHaveCount(0);
});

test("supports a sticky desktop outline, duplicate fragments, and browser history", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${fixtureOrigin}${article}?ref=outline`);
  const nav = page.getByRole("navigation", { name: "On this page" });
  const title = page.getByRole("heading", { level: 1 });
  await expect(title).toBeVisible();
  await expect(page.getByRole("button", { name: "Contents" })).toHaveCount(0);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  expect((await nav.boundingBox())!.x).toBeLessThan((await title.boundingBox())!.x);
  expect((await title.boundingBox())!.width).toBeLessThan(1440 * 0.6);
  const articleBox = await title.boundingBox();
  await expect(nav.getByRole("link")).toHaveCount(4);
  await nav.hover();
  await expect(nav.getByRole("link", { name: "Text and résumé" })).toBeVisible();
  const subsection = nav.getByRole("link", { name: "Text and résumé" });
  const section = nav.getByRole("link", { name: "What goes in the header?" }).first();
  expect((await subsection.boundingBox())!.x).toBeGreaterThan((await section.boundingBox())!.x);
  expect((await title.boundingBox())!.x).toBeCloseTo(articleBox!.x, 0);
  expect((await title.boundingBox())!.width).toBeCloseTo(articleBox!.width, 0);

  await page.evaluate(() => window.scrollTo(0, 620));
  await expect(nav).toBeInViewport();
  const stickyTop = (await nav.boundingBox())!.y;
  await page.evaluate(() => window.scrollBy(0, 150));
  await expect.poll(async () => (await nav.boundingBox())!.y).toBeCloseTo(stickyTop, 0);
  const savedScroll = await page.evaluate(() => window.scrollY);
  await nav.hover();
  const secondHeading = nav.getByRole("link", { name: "What goes in the header?" }).last();
  await expect(secondHeading).toHaveAttribute("href", `${article}?ref=outline#section-what-goes-in-the-header-1`);
  await secondHeading.click();
  await expect(page.locator("#section-what-goes-in-the-header-1")).toBeFocused();
  await expect(page.locator("#section-what-goes-in-the-header-1")).toBeInViewport();
  await expect(nav).toBeVisible();
  await page.goBack();
  await expect.poll(() => page.evaluate((y) => Math.abs(window.scrollY - y), savedScroll)).toBeLessThan(5);
  await page.goForward();
  await expect(page.locator("#section-what-goes-in-the-header-1")).toBeInViewport();
});

for (const width of [320, 390, 768]) {
  test(`keeps the outline and deep links usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
    await page.goto(`${fixtureOrigin}${article}#section-code-and-evidence`);
    const codeHeading = page.getByRole("heading", { name: "Code and evidence", level: 2 });
    const nav = page.getByRole("navigation", { name: "On this page" });
    await expect(codeHeading).toBeInViewport();
    await expect(nav).toBeVisible();
    await expect(page.getByRole("button", { name: "Contents" })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Expand outline" })).toBeVisible();
    await expect(nav.locator('a[aria-label="Code and evidence"]')).toHaveAttribute("aria-current", "location");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const code = page.getByRole("region", { name: "Code block" });
    expect(await code.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);

    await page.getByRole("button", { name: "Expand outline" }).click();
    await expect(nav.getByRole("link", { name: "Code and evidence" })).toBeVisible();
    const subsection = nav.getByRole("link", { name: "Text and résumé" });
    const section = nav.getByRole("link", { name: "What goes in the header?" }).first();
    expect((await subsection.boundingBox())!.x).toBeGreaterThan((await section.boundingBox())!.x);
    await subsection.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#section-text-and-r%C3%A9sum%C3%A9$/);
    const target = page.getByRole("heading", { name: "Text and résumé", level: 3 });
    await expect(target).toBeFocused();
    await expect(target).toBeInViewport();
    await expect(nav).toBeVisible();
    await page.reload();
    await expect(target).toBeInViewport();
  });
}
