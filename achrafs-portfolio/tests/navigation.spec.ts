import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://**/*", (route) => route.abort());
});

test("serves clean URLs, per-page metadata, and true 404 responses", async ({ request }) => {
  const work = await request.get("/work/signlingo");
  expect(work.status()).toBe(200);
  const html = await work.text();
  expect(html).toContain('<title>SignLingo: Real-Time ASL Gloss Translator and Feedback System | Achraf Azzaoui</title>');
  expect(html).toContain('rel="canonical" href="https://achrafazzaoui.vercel.app/work/signlingo"');
  expect(html).toContain('property="og:url" content="https://achrafazzaoui.vercel.app/work/signlingo"');

  const slash = await request.get("/work/signlingo/?ref=test", { maxRedirects: 0 });
  expect(slash.status()).toBe(308);
  expect(slash.headers().location).toBe("/work/signlingo?ref=test");
  expect((await request.get("/work/signlingo.html", { maxRedirects: 0 })).headers().location)
    .toBe("/work/signlingo");

  for (const path of ["/not-a-page", "/work/not-a-slug", "/writing/not-a-slug", "/resources/not-a-slug", "/work/SignLingo"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(404);
    const missingHtml = await response.text();
    expect(missingHtml).toContain('<meta name="robots" content="noindex, follow">');
    expect(missingHtml).not.toContain('rel="canonical"');
  }
  expect((await request.get("/assets/missing.js")).status()).toBe(404);
  expect((await request.get("/profile.png")).headers()["content-type"]).toContain("image/png");
  const writing = await request.get("/writing");
  expect(writing.status()).toBe(200);
  expect(await writing.text()).not.toContain('<meta name="robots" content="noindex, follow">');
  expect(await writing.text()).toContain("Writing");
  expect((await request.get("/writing/articles"))?.status()).toBe(200);
  expect((await request.get("/writing/essays"))?.status()).toBe(200);
  expect((await request.get("/writing/notes"))?.status()).toBe(200);
  const article = await request.get("/writing/bridging-the-gap-bits-bytes-and-everything-nice");
  expect(article.status()).toBe(200);
  expect(await article.text()).toContain("<title>Bridging the Gap: Bits, Bytes, and Everything Nice | Achraf Azzaoui</title>");
  expect((await request.get("/library"))?.status()).toBe(200);
  expect((await request.get("/library/future-reading"))?.status()).toBe(200);
  const resources = await request.get("/resources");
  expect(resources.status()).toBe(200);
  expect(await resources.text()).toContain("<title>Resources | Achraf Azzaoui</title>");
  expect(await resources.text()).not.toContain('<meta name="robots" content="noindex, follow">');
  const sitemap = await request.get("/sitemap.xml");
  const xml = await sitemap.text();
  expect(xml).toContain("<loc>https://achrafazzaoui.vercel.app/work/signlingo</loc>");
  expect(xml).toContain("/writing</loc>");
  expect(xml).toContain("/resources</loc>");
  expect(xml).not.toContain("fixture-resource");
  expect(xml).toContain("/writing/articles</loc>");
  expect(xml).toContain("/writing/bridging-the-gap-bits-bytes-and-everything-nice</loc>");
  expect(xml).not.toContain("/writing/essays</loc>");
  expect(xml).not.toContain("/writing/notes</loc>");
});

test("loads each migrated project directly, including refresh and metadata", async ({ page }) => {
  for (const [slug, heading] of [
    ["rice-ems-scheduling-optimizer", /Rice EMS Scheduling Optimizer/],
    ["signlingo", /SignLingo/],
    ["protege", /Learning Platform/],
    ["mlb-game-predictor", /MLB Game Predictor/],
    ["portfolio-website", /Personal Portfolio Website/],
  ] as const) {
    expect((await page.goto(`/work/${slug}`))?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: heading, level: 1 })).toBeVisible();
    await expect(page.getByText("Project overview", { exact: true })).toBeVisible();
    await expect(page.getByRole("term").filter({ hasText: "Outcome" })).toBeVisible();
    const viewCode = page.getByRole("link", { name: "View code" });
    await expect(viewCode).toHaveAttribute("href", /^https:\/\/github\.com\//);
    await expect(viewCode).toHaveAttribute("target", "_blank");
    await expect(viewCode).toHaveAttribute("rel", "noopener noreferrer");
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Work" }))
      .toHaveAttribute("aria-current", "page");
  }
  expect((await page.reload())?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Personal Portfolio Website" })).toBeVisible();
});

test("shows all five Work projects, EMS first, without a project dialog", async ({ page }) => {
  await page.goto("/work");
  const projects = page.getByRole("main").getByRole("article");
  await expect(projects).toHaveCount(5);
  expect(await projects.getByRole("link").evaluateAll((links) => links.map((link) => link.getAttribute("href")))).toEqual([
    "/work/rice-ems-scheduling-optimizer",
    "/work/signlingo",
    "/work/protege",
    "/work/mlb-game-predictor",
    "/work/portfolio-website",
  ]);
  for (const project of await projects.all()) {
    const image = project.getByRole("img");
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
  const ems = projects.first();
  await expect(ems).toContainText("editable shift schedules");
  await expect(ems.getByRole("img")).toHaveAttribute("src", "/rice-ems-calendar.png");
  await ems.getByRole("link").click();
  await expect(page).toHaveURL("/work/rice-ems-scheduling-optimizer");
  await expect(page.getByRole("heading", { name: "Rice EMS Scheduling Optimizer", level: 1 })).toBeVisible();
  await expect(page.getByRole("main").getByRole("img")).toHaveAttribute("src", "/rice-ems-calendar.png");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("/#projects");
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeVisible();
  await expect(page.locator("#projects li a").first()).toHaveAttribute("href", "/work/rice-ems-scheduling-optimizer");
  await expect(page.locator("#projects img")).toHaveCount(0);
  await expect(page.locator("#projects").getByText("May 2025").first()).toBeVisible();
  await expect(page.locator("#projects").getByText("January 2025")).toBeVisible();
});

test("publishes the SignLingo source and paper, not a duplicate demo link", async ({ page }) => {
  await page.goto("/work/signlingo");
  const signLingoCode = page.getByRole("link", { name: "View code" });
  await expect(signLingoCode).toHaveAttribute("href", "https://github.com/j00lee/SignLingo");
  await expect(signLingoCode).toHaveAttribute("target", "_blank");
  await expect(signLingoCode).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByRole("link", { name: "Read the paper" })).toHaveAttribute(
    "href", "https://drive.google.com/file/d/1xayC42N9IPsycPkAotcoMTFNYmJJKARx/view?usp=sharing",
  );
  await expect(page.getByRole("link", { name: /demo/i })).toHaveCount(0);
});

test("restores scroll on back and resets scroll for a new page", async ({ page }) => {
  await page.goto("/work");
  const project = page.getByRole("link", { name: "Personal Portfolio Website", exact: true });
  await project.evaluate((element) => element.scrollIntoView({ block: "center" }));
  const y = await page.evaluate(() => window.scrollY);
  expect(y).toBeGreaterThan(100);
  await project.click();
  await expect(page).toHaveURL("/work/portfolio-website");
  await expect(page.getByRole("main")).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page).toHaveTitle("Personal Portfolio Website | Achraf Azzaoui");

  await page.goBack();
  await expect(page).toHaveURL("/work");
  await expect.poll(() => page.evaluate((expected) => Math.abs(window.scrollY - expected), y)).toBeLessThan(5);
  await page.goForward();
  await expect(page.getByRole("heading", { name: "Personal Portfolio Website" })).toBeVisible();
});

test("keeps home fragments and cross-route contact links accessible", async ({ page }) => {
  await page.goto("/#experience");
  await expect(page.locator("#experience")).toBeInViewport();
  await expect(page.locator("#experience").getByRole("heading", { name: "AWS" })).toBeVisible();
  await expect(page.locator("#experience").getByText("Data center technician tool for rack-level bills of materials")).toBeVisible();
  await expect(page.locator("#experience").getByRole("heading", { name: "RSM" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Skills" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "About", exact: true })).toHaveCount(0);
  await page.goto("/about");
  await expect(page.getByRole("heading", { name: "Experience", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "AWS" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Open City Labs" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Skills" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Interests" })).toHaveCount(0);
  await expect(page.getByText("I worked at AWS in Fall 2026 and at LinkedIn in Summer 2026 as a software engineering intern.")).toBeVisible();
  await expect(page.getByText("(visca barca!)")).toBeVisible();
  await expect(page.getByText("I am planning a hashing project about distributing keys across servers.")).toHaveCount(0);
  await expect(page.getByText("rack-level bill of materials")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Additional experience" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "CodePath" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Rice University School of Engineering and Computing" })).toBeVisible();
  await expect(page.getByText("Undergraduate Research Assistant")).toBeVisible();
  await expect(page.getByText("Part-time")).toBeVisible();
  await expect(page.getByText("May 2025 – Jul 2026")).toBeVisible();
  await expect(page.getByText("Present")).toHaveCount(0);
  await expect(page.getByText("foot traffic")).toBeVisible();
  await expect(page.getByText("5,000+ daily sensor readings")).toBeVisible();
  await expect(page.getByText("50,000+ residents")).toBeVisible();
  await expect(page.getByText("15 regions")).toBeVisible();
  await expect(page.locator("#experience h3")).toHaveCount(10);
  await expect(page.getByText("Building agentic AI tools")).toHaveCount(0);
  await expect(page.getByText("Flex Labor")).toHaveCount(0);
  await expect(page.getByText("Amazon")).toHaveCount(0);
  await expect(page.getByText("Go · C · C++")).toBeVisible();
  await page.getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page).toHaveURL("/#contact");
  await expect(page.locator("#contact")).toBeFocused();
  await expect(page.locator("#contact")).toBeInViewport();
  await expect(page.locator("#contact").getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:aa270@rice.edu");
  await expect(page.locator("#contact").getByRole("link", { name: "GitHub" })).toHaveCount(0);
  await expect(page.locator("#contact").getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/achraf-azzaoui/");
  await expect(page.getByRole("banner").getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/AchrafAzzaoui");
  await expect(page.locator("#contact form")).toHaveCount(0);
  await page.reload();
  await expect(page.locator("#contact")).toBeInViewport();
});

test("opens LinkedIn and GitHub in a new tab", async ({ page }) => {
  await page.goto("/");
  for (const name of ["GitHub", "LinkedIn"] as const) {
    const link = page.getByRole("banner").getByRole("link", { name });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  const resume = await page.request.get("/resume", { maxRedirects: 0 });
  expect(resume.status()).toBe(308);
  expect(resume.headers().location).toBe("/resume.pdf");
  const pdf = await page.request.get("/resume.pdf");
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("pdf");
  expect(pdf.headers()["content-disposition"]).toContain("Achraf_Azzaoui_Resume.pdf");
});

test("does not outline the whole page after a nav click", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Work" }).click();
  await expect(page).toHaveURL("/work");
  await expect(page.getByRole("main")).toBeFocused();
  const outline = await page.getByRole("main").evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(outline).toBe("none");
  const workLink = page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Work" });
  await page.keyboard.press("Tab");
  while (!(await workLink.evaluate((element) => element === document.activeElement))) {
    await page.keyboard.press("Tab");
  }
  await expect(workLink).toBeFocused();
  const controlOutline = await workLink.evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(controlOutline).not.toBe("none");
});

test("provides a keyboard skip link and a résumé reachable from home", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Backend engineering, systems, and applied AI." })).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  const resumeButton = page.getByRole("link", { name: "View résumé" });
  await expect(resumeButton).toHaveAttribute("href", "/resume.pdf");
  await expect(resumeButton).toHaveAttribute("target", "_blank");
  await expect(resumeButton).toHaveAttribute("rel", "noopener noreferrer");
  await expect(page.getByRole("link", { name: "More about me" })).toHaveAttribute("href", "/about");
  const navResume = page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Résumé" });
  await expect(navResume).toHaveAttribute("href", "/resume.pdf");
  await expect(navResume).toHaveAttribute("target", "_blank");
  await expect(page.getByText("I am a senior at Rice University studying Computer Science.")).toBeVisible();
  await expect(page.getByText("Amazon")).toHaveCount(0);
  await expect(page.getByText("currently working at AWS")).toHaveCount(0);
});

test("offers keyboard-friendly mobile navigation and Writing section links", async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 760 });
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Open menu" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Mobile menu" });
    await expect(dialog.getByRole("button", { name: "Close menu" })).toBeFocused();
    await expect(dialog.getByRole("link", { name: "All writing" })).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Articles" })).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Essays" })).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Notes" })).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Library" })).toBeVisible();
    await expect(dialog.getByText("Books that have left a significant impression on me, and that I would recommend.")).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Resources" })).toBeVisible();
    await expect(dialog.getByText("Edtech resources for learning, with notes on each.")).toBeVisible();
    await expect(dialog.getByRole("link", { name: "About" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await dialog.getByRole("link", { name: "Work", exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("main")).toBeFocused();
    await expect(page).toHaveURL("/work");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
});

test("renders the not-found page and returns to a normal indexable home", async ({ page }) => {
  expect((await page.goto("/writing/not-a-real-entry"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.locator('head meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute("href", "https://achrafazzaoui.vercel.app/");
});
