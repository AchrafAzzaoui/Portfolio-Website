import { expect, test } from "@playwright/test";

const fixtureOrigin = "http://127.0.0.1:48173";

test.beforeEach(async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
});

test("lists the published article and keeps empty writing sections honest", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/writing");
  await expect(page.getByRole("heading", { name: "Writing", level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bridging the Gap: Bits, Bytes, and Everything Nice" })).toBeVisible();
  await expect(page.getByRole("group", { name: "Topics" }).getByRole("button", { name: "All" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Systems" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Engineering" })).toBeVisible();
  await expect(page.getByRole("button", { name: "All Topics" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "All Types" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "List view" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: "Writing" })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByText("Rendezvous hashing")).toHaveCount(0);
  await expect(page.getByText("On consistent hashing")).toHaveCount(0);
  await expect(page.getByText("No writing has been published yet.")).toHaveCount(0);

  await page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: "Writing" }).click();
  const menu = page.getByRole("menu", { name: "Writing" });
  await expect(menu.getByRole("menuitem", { name: "Essays" })).toBeVisible();
  await expect(menu.getByText("Long-form writing with a point of view.")).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: "Notes" })).toBeVisible();
  await expect(menu.getByText("Short notes on things I am still working through.")).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: "Library" })).toBeVisible();
  await expect(menu.getByText("Books that have left a significant impression on me, and that I would recommend.")).toBeVisible();
  await expect(menu.getByRole("menuitem", { name: "Resources" })).toBeVisible();
  await expect(menu.getByText("Edtech resources for learning, with notes on each.")).toBeVisible();
  const menuBox = await menu.boundingBox();
  expect(menuBox).not.toBeNull();
  expect(menuBox!.x).toBeGreaterThanOrEqual(0);
  expect(menuBox!.x + menuBox!.width).toBeLessThanOrEqual(1280);

  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 768, height: 900 });
  await page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: "Writing" }).click();
  const tabletMenu = page.getByRole("menu", { name: "Writing" });
  await expect(tabletMenu).toBeVisible();
  const tabletBox = await tabletMenu.boundingBox();
  expect(tabletBox).not.toBeNull();
  expect(tabletBox!.x).toBeGreaterThanOrEqual(0);
  expect(tabletBox!.x + tabletBox!.width).toBeLessThanOrEqual(768);

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/writing/articles");
  await expect(page.getByRole("heading", { name: "Articles", level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bridging the Gap: Bits, Bytes, and Everything Nice" })).toBeVisible();
  await page.getByRole("link", { name: "Bridging the Gap: Bits, Bytes, and Everything Nice" }).click();
  await expect(page).toHaveURL("/writing/bridging-the-gap-bits-bytes-and-everything-nice");
  await expect(page.getByRole("heading", { name: "Bridging the Gap: Bits, Bytes, and Everything Nice", level: 1 })).toBeVisible();
  const medium = page.getByRole("link", { name: "Medium" });
  await expect(medium).toHaveAttribute("href", "https://medium.com/@aa270/bridging-the-gap-bits-bytes-and-everything-nice-38f089573ac8");
  await expect(page.getByText("Thank you for reading")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Contents" })).toHaveCount(0);
  const contents = page.getByRole("navigation", { name: "On this page" });
  await expect(contents).toBeVisible();
  await contents.hover();
  await expect(contents.getByRole("link", { name: "How computers store numbers" })).toBeVisible();
  await expect(contents.getByRole("link", { name: "Why this works for machine learning" })).toBeVisible();
  const bytes = page.getByRole("img", { name: /Eight bytes representing the JavaScript number 42/ });
  const layout = page.getByRole("img", { name: /IEEE 754 layout/ });
  const floats = page.getByRole("img", { name: /IEEE 754 encodings of 0.1 and 0.2/ });
  await bytes.scrollIntoViewIfNeeded();
  await expect(bytes).toBeVisible();
  await layout.scrollIntoViewIfNeeded();
  await expect(layout).toBeVisible();
  await floats.scrollIntoViewIfNeeded();
  await expect(floats).toBeVisible();
  await expect(page.locator("pre").filter({ hasText: "let x = 42;" })).toBeVisible();
  await page.goto("/writing/essays");
  await expect(page.getByRole("heading", { name: "Essays", level: 1 })).toBeVisible();
  await expect(page.getByText("No essays have been published yet.")).toBeVisible();
  await page.goto("/writing/notes");
  await expect(page.getByRole("heading", { name: "Notes", level: 1 })).toBeVisible();
  await expect(page.getByText("No notes have been published yet.")).toBeVisible();

  await page.goto("/library");
  await expect(page.getByRole("heading", { name: /Library/, level: 1 })).toBeVisible();
  await expect(page.locator("#main-content").getByText("Books that have left a significant impression on me, and that I would recommend.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Future reading" })).toBeVisible();
  const merit = page.getByRole("link", { name: /The Tyranny of Merit/ });
  await expect(merit).toBeVisible();
  await expect(merit).toHaveAttribute("target", "_blank");
  await expect(merit).toHaveAttribute("rel", "noopener noreferrer");
  const cover = merit.getByRole("img", { name: "Cover of The Tyranny of Merit" });
  await expect(cover).toBeVisible();
  await expect(cover).toHaveAttribute("src", "/library/tyranny-of-merit.png");
  await expect(cover).toHaveCSS("border-radius", "6px");
  await expect(merit.locator("p").filter({ hasText: "The Tyranny of Merit" })).toHaveCount(1);
  await expect(cover).not.toContainText("The Tyranny of Merit");
  await page.getByRole("link", { name: "Future reading" }).click();
  await expect(page).toHaveURL("/library/future-reading");
  await expect(page.getByRole("heading", { name: /Future reading/, level: 1 })).toBeVisible();
  await expect(page.locator("#main-content").getByText("Books I want to read next.")).toBeVisible();
  await expect(page.locator("#main-content").getByText("No books have been added yet.")).toBeVisible();
  await expect(page.getByRole("link", { name: /The Tyranny of Merit/ })).toHaveCount(0);

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Backend engineering, systems, and applied AI." })).toBeVisible();
  await expect(page.getByText("I worked at AWS in Fall 2026 and at LinkedIn in Summer 2026 as a software engineering intern.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Writing", level: 2 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bridging the Gap: Bits, Bytes, and Everything Nice" })).toBeVisible();
  await expect(page.getByText("Article · November 2025")).toBeVisible();
  await expect(page.getByText("No writing has been published yet.")).toHaveCount(0);
});

test("lists fixture writing in the garden layout and opens a detail page", async ({ page, request }) => {
  expect((await request.get("/writing/archive-note")).status()).toBe(404);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${fixtureOrigin}/`);
  await page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: "Writing" }).click();
  await page.getByRole("menuitem", { name: "Articles" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing/articles`);
  await expect(page.getByRole("heading", { name: "Articles", level: 1 })).toBeVisible();
  await expect(page.getByRole("article").getByRole("heading")).toHaveText([
    "A field guide to the reading layout",
    "Bridging the Gap: Bits, Bytes, and Everything Nice",
    "Fixture article with a cover",
  ]);
  await page.goto(`${fixtureOrigin}/writing/notes`);
  await expect(page.getByRole("heading", { name: "Fixture note on assignment" })).toBeVisible();
  await expect(page.getByRole("article")).toHaveCount(1);

  await page.goto(`${fixtureOrigin}/`);
  await expect(page.getByRole("heading", { name: "Writing", level: 2 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "A field guide to the reading layout" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fixture note on assignment" })).toBeVisible();

  await page.goto(`${fixtureOrigin}/writing`);
  await expect(page.getByRole("heading", { name: "Essays", level: 2 })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Articles", level: 2 })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Notes", level: 2 })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Fixture essay on measurement" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fixture note on assignment" })).toBeVisible();
  await expect(page.getByRole("article").getByRole("heading")).toHaveText([
    "Fixture note on assignment",
    "Fixture essay on measurement",
    "A field guide to the reading layout",
    "Bridging the Gap: Bits, Bytes, and Everything Nice",
    "Fixture article with a cover",
  ]);
  await page.getByRole("link", { name: "Fixture note on assignment" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing/archive-note`);
  await expect(page.getByRole("heading", { name: "Fixture note on assignment", level: 1 })).toBeVisible();
  await page.getByRole("link", { name: "All writing" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing`);
});

test("filters by subject and keeps the topic when the layout changes", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${fixtureOrigin}/writing`);
  await page.getByRole("button", { name: "Society" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing?subject=society`);
  await expect(page.getByRole("article")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Fixture essay on measurement" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Society" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Systems" }).click();
  await expect(page).toHaveURL(/subject=systems%2Csociety|subject=systems,society/);
  await expect(page.getByRole("heading", { name: "Fixture note on assignment" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fixture essay on measurement" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Systems" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Society" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Grid view" }).click();
  await expect(page).toHaveURL(/view=grid/);
  await expect(page).toHaveURL(/subject=systems/);
  await expect(page).toHaveURL(/subject=society|society/);
  await expect(page.getByRole("button", { name: "Systems" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("heading", { name: "Fixture essay on measurement" })).toBeVisible();

  await page.getByRole("button", { name: "All" }).click();
  await expect(page).toHaveURL(`${fixtureOrigin}/writing?view=grid`);
  await expect(page.getByRole("button", { name: "Grid view" })).toHaveAttribute("aria-pressed", "true");

  await page.goto(`${fixtureOrigin}/writing?format=essay`);
  await expect(page.getByRole("heading", { name: "Fixture essay on measurement" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fixture note on assignment" })).toHaveCount(0);

  await page.goto(`${fixtureOrigin}/writing?sort=oldest&view=grid`);
  await expect(page.getByRole("article").getByRole("heading").first()).toHaveText("Fixture article with a cover");
  await expect(page.getByRole("img", { name: "Portrait used by the writing archive fixture" })).toBeVisible();
});

for (const width of [320, 390]) {
  test(`keeps the writing archive usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    await page.goto(`${fixtureOrigin}/writing`);
    await expect(page.getByRole("heading", { name: "Writing", level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Fixture essay on measurement" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.goto("/writing");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.goto("/library");
    await expect(page.getByRole("heading", { name: /Library/, level: 1 })).toBeVisible();
    await page.goto("/library/future-reading");
    await expect(page.getByRole("heading", { name: /Future reading/, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}
