import { expect, test } from "@playwright/test";

const fixtureOrigin = "http://127.0.0.1:48173";

test.beforeEach(async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
});

test("shows the empty Resources page and keeps drafts unpublished", async ({ page, request }) => {
  expect((await request.get("/resources/fixture-resource")).status()).toBe(404);
  expect((await request.get("/resources/not-a-resource")).status()).toBe(404);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("fixture-resource");

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/writing");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: "Writing" }).click();
  await page.getByRole("menuitem", { name: "Resources" }).click();
  await expect(page).toHaveURL("/resources");
  await expect(page.getByRole("heading", { name: "Resources", level: 1 })).toBeVisible();
  await expect(page.locator("#main-content").getByText("Edtech resources for learning, with notes on each.")).toBeVisible();
  await expect(page.locator("#main-content").getByText("No resources have been added yet.")).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(0);
  await expect(page.getByRole("group", { name: "Tags" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Writing" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Work" }))
    .not.toHaveAttribute("aria-current", "page");

  await page.goto("/resources/not-a-resource");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("lists fixture resources, filters by tag, and opens a review", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${fixtureOrigin}/resources`);
  await expect(page.getByRole("heading", { name: "Resources", level: 1 })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(2);
  await expect(page.getByRole("heading", { name: "Fixture draft resource" })).toHaveCount(0);
  await expect(page.getByRole("group", { name: "Tags" }).getByRole("button", { name: "All" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Systems" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Pedagogy" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Draft only" })).toHaveCount(0);

  await page.getByRole("button", { name: "Systems" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/resources?tag=systems`);
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Fixture learning resource" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fixture untagged resource" })).toHaveCount(0);

  await page.getByRole("link", { name: "Fixture learning resource" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/resources/fixture-resource`);
  await expect(page.getByRole("heading", { name: "Fixture learning resource", level: 1 })).toBeVisible();
  await expect(page.getByText("This fixture review stays outside the published collection.")).toBeVisible();
  await expect(page.getByRole("list", { name: "Tags" })).toHaveText(/SystemsPedagogy/);
  const visit = page.getByRole("link", { name: "Visit resource" });
  await expect(visit).toHaveAttribute("href", "https://example.com/fixture-resource");
  await expect(visit).toHaveAttribute("target", "_blank");
  await expect(visit).toHaveAttribute("rel", "noopener noreferrer");
  await page.getByRole("link", { name: "All resources" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/resources`);
});

for (const width of [320, 390]) {
  test(`keeps the Resources page usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto("/resources");
    await expect(page.getByRole("heading", { name: "Resources", level: 1 })).toBeVisible();
    await expect(page.getByText("No resources have been added yet.")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);

    await page.goto(`${fixtureOrigin}/resources`);
    await expect(page.getByRole("heading", { name: "Fixture learning resource" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}
