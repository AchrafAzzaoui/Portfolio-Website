import { expect, test } from "@playwright/test";

const fixtureOrigin = "http://127.0.0.1:48173";

test.beforeEach(async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
});

test("keeps the published writing archive empty and honest in the nav", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/writing");
  await expect(page.getByRole("heading", { name: "Writing", level: 1 })).toBeVisible();
  await expect(page.getByText("No writing has been published yet.")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: "Writing" })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(0);
  await expect(page.getByText("Rendezvous hashing")).toHaveCount(0);
  await expect(page.getByText("On consistent hashing")).toHaveCount(0);

  await page.goto("/writing/articles");
  await expect(page.getByRole("heading", { name: "Articles", level: 1 })).toBeVisible();
  await expect(page.getByText("No articles have been published yet.")).toBeVisible();
  await page.goto("/writing/essays");
  await expect(page.getByRole("heading", { name: "Essays", level: 1 })).toBeVisible();
  await expect(page.getByText("No essays have been published yet.")).toBeVisible();
  await page.goto("/writing/notes");
  await expect(page.getByRole("heading", { name: "Notes", level: 1 })).toBeVisible();
  await expect(page.getByText("No notes have been published yet.")).toBeVisible();

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Backend engineering, systems, and applied AI." })).toBeVisible();
  await expect(page.getByText("Previous SWE intern at AWS and LinkedIn.", { exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Writing", level: 2 })).toBeVisible();
  await expect(page.getByText("No writing has been published yet.")).toBeVisible();
});

test("lists fixture writing newest first and opens a detail page", async ({ page, request }) => {
  expect((await request.get("/writing/archive-note")).status()).toBe(404);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${fixtureOrigin}/`);
  await page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: "Writing" }).click();
  await page.getByRole("menuitem", { name: "Articles" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing/articles`);
  await expect(page.getByRole("heading", { name: "Articles", level: 1 })).toBeVisible();
  await expect(page.getByRole("article").getByRole("heading")).toHaveText([
    "A field guide to the reading layout",
    "Fixture article with a cover",
  ]);
  await page.goto(`${fixtureOrigin}/writing/notes`);
  await expect(page.getByRole("heading", { name: "Fixture note on assignment" })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(1);

  await page.goto(`${fixtureOrigin}/`);
  await expect(page.getByRole("heading", { name: "Writing", level: 2 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "A field guide to the reading layout" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Notes", level: 3 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Fixture note on assignment" })).toBeVisible();

  await page.goto(`${fixtureOrigin}/writing`);
  const titles = page.getByRole("article").getByRole("heading");
  await expect(titles).toHaveText([
    "Fixture note on assignment",
    "Fixture essay on measurement",
    "A field guide to the reading layout",
    "Fixture article with a cover",
  ]);
  await page.getByRole("link", { name: "Fixture note on assignment" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing/archive-note`);
  await expect(page.getByRole("heading", { name: "Fixture note on assignment", level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "All writing" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing`);
});

test("filters by subject and format, then preserves those choices across view switches", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${fixtureOrigin}/writing`);
  await page.getByRole("button", { name: "Society" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing?subject=society`);
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Fixture essay on measurement" })).toBeVisible();

  await page.getByRole("button", { name: "All formats" }).click();
  await page.getByRole("menuitemradio", { name: "Essays" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing?subject=society&format=essay`);

  await page.getByRole("button", { name: "Grid view" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing?subject=society&format=essay&view=grid`);
  await expect(page.getByRole("button", { name: "Grid view" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Society" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Essays" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fixture essay on measurement" })).toBeVisible();
  await expect(page.getByRole("img")).toHaveCount(0);

  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("button", { name: "Essays" }).click();
  await page.getByRole("menuitemradio", { name: "All formats" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing?view=grid`);
  await expect(page.getByRole("button", { name: "All formats" })).toBeVisible();
  await page.getByLabel("Sort").selectOption("oldest");
  await expect(page).toHaveURL(`${fixtureOrigin}/writing?view=grid&sort=oldest`);
  await expect(page.getByRole("article").getByRole("heading")).toHaveText([
    "Fixture article with a cover",
    "A field guide to the reading layout",
    "Fixture essay on measurement",
    "Fixture note on assignment",
  ]);
  await expect(page.getByRole("img", { name: "Portrait used by the writing archive fixture" })).toBeVisible();
  await page.getByRole("button", { name: "List view" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing?sort=oldest`);
  await expect(page.getByLabel("Sort")).toHaveValue("oldest");
});

test("operates the format menu with the keyboard", async ({ page }) => {
  await page.goto(`${fixtureOrigin}/writing`);
  const trigger = page.getByRole("button", { name: "All formats" });
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menu", { name: "Formats" })).toBeVisible();
  await expect(page.getByRole("menuitemradio", { name: "All formats" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menuitemradio", { name: "Articles" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(`${fixtureOrigin}/writing?format=article`);
  await expect(page.getByRole("button", { name: "Articles" })).toBeFocused();
  await expect(page.getByRole("article")).toHaveCount(2);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu", { name: "Formats" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Articles" })).toBeFocused();
});

for (const width of [320, 390]) {
  test(`keeps the writing archive usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto(`${fixtureOrigin}/writing?view=grid`);
    await expect(page.getByRole("heading", { name: "Writing", level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: "Grid view" })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "All formats" }).click();
    const menu = page.getByRole("menu", { name: "Formats" });
    await expect(menu).toBeVisible();
    const box = await menu.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    await expect(page.getByRole("menuitemradio", { name: "All formats" })).toBeVisible();
    await expect(page.getByRole("menuitemradio", { name: "Notes" })).toBeVisible();
    await page.keyboard.press("Escape");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.goto("/writing");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}
