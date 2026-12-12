import { test, expect } from "@playwright/test";

const DEV = "http://localhost:3000";
const PROD = "http://localhost:3001";

test.describe("navigation", () => {
  test("navbar links to the blog and marks it active", async ({ page }) => {
    await page.goto(`${DEV}/`);

    const writingLink = page
      .getByRole("navigation")
      .getByRole("link", { name: "Writing" });
    await expect(writingLink).toBeVisible();

    await writingLink.click();
    await page.waitForURL("**/posts");
    await expect(page.getByRole("heading", { name: "Writing" })).toBeVisible();

    // Active state follows onto blog pages
    await expect(
      page.getByRole("navigation").getByRole("link", { name: "Writing" }),
    ).toHaveClass(/btn-active/);
  });

  test("homepage hero shows Writing, Open source, and Awards CTAs", async ({
    page,
  }) => {
    await page.goto(`${DEV}/`);

    const heroCtas = page.locator("main section").first().locator("a.btn");
    await expect(heroCtas).toHaveText(["Writing", "Open source", "Awards"]);
    await expect(heroCtas.nth(0)).toHaveAttribute("href", "/posts");
    await expect(heroCtas.nth(1)).toHaveAttribute("href", "/open-source");
    await expect(heroCtas.nth(2)).toHaveAttribute("href", "/awards");

    await heroCtas.nth(0).click();
    await page.waitForURL("**/posts");
    await expect(page.getByRole("heading", { name: "Writing" })).toBeVisible();
  });
});

test.describe("blog archive (dev: drafts visible)", () => {
  test("archive groups posts by year", async ({ page }) => {
    await page.goto(`${DEV}/posts`);

    await expect(page.getByRole("heading", { name: "Writing" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "2018", exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "2007", exact: true }),
    ).toBeVisible();

    // Draft posts are badged in dev; published ones are not
    await expect(page.locator(".badge-warning").first()).toHaveText("draft");
  });

  test("search filters cards and shows a no-match state", async ({ page }) => {
    await page.goto(`${DEV}/posts`);

    const total = await page.locator("[data-post-card]").count();
    expect(total).toBeGreaterThan(40);

    const search = page.getByRole("searchbox", { name: "Filter posts" });
    await search.fill("ultra-marathon");
    await expect(page.locator("[data-post-card]:visible")).toHaveCount(1);

    await search.fill("zzzz-no-such-post-zzzz");
    await expect(page.locator("[data-post-card]:visible")).toHaveCount(0);
    await expect(page.locator("#no-search-results")).toBeVisible();
  });
});

test.describe("single post (dev)", () => {
  test("renders with article meta, canonical link, and JSON-LD", async ({
    page,
  }) => {
    const response = await page.goto(
      `${DEV}/posts/we-gotta-stop-calling-it-community`,
    );
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/community/);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      "content",
      "article",
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://luchini.nyc/posts/we-gotta-stop-calling-it-community",
    );
    await expect(
      page.locator('script[type="application/ld+json"]'),
    ).toBeAttached();

    // Draft badge is visible in dev
    await expect(page.locator(".badge-warning")).toHaveText("draft");
  });

  test("renders table of contents with working anchors", async ({ page }) => {
    await page.goto(
      `${DEV}/posts/how-to-avoid-headaches-when-integrating-service-providers-and-consumers`,
    );

    await expect(page.locator(".collapse-title")).toHaveText("Contents");

    const tocLink = page.locator(".collapse-content a", {
      hasText: "The scenario",
    });
    await expect(tocLink).toHaveAttribute("href", "#the-scenario");
    await expect(page.locator("h2#the-scenario")).toBeAttached();
  });
});

test.describe("tag pages (dev)", () => {
  test("tag page lists only its posts", async ({ page }) => {
    await page.goto(`${DEV}/tags/clojure`);

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "clojure",
    );
    await expect(page.locator("[data-post-card]")).toHaveCount(3);
  });

  test("unknown tag shows the not-found state", async ({ page }) => {
    await page.goto(`${DEV}/tags/nope-not-a-tag`);
    await expect(page.getByText("Tag not found")).toBeVisible();
  });
});

test.describe("production mode gates drafts", () => {
  test("archive lists only published posts", async ({ page }) => {
    await page.goto(`${PROD}/posts`);

    await expect(page.getByText("No posts published yet")).toHaveCount(0);
    await expect(page.locator("[data-post-card]")).toHaveCount(18);
    // Drafts are excluded entirely in production, so no draft badges
    await expect(page.locator(".badge-warning")).toHaveCount(0);
  });

  test("draft post URLs return 404", async ({ page }) => {
    const response = await page.goto(
      `${PROD}/posts/we-gotta-stop-calling-it-community`,
    );
    expect(response?.status()).toBe(404);
  });

  test("published post URLs return 200", async ({ page }) => {
    const response = await page.goto(
      `${PROD}/posts/disconnect-urgency-from-importance`,
    );
    expect(response?.status()).toBe(200);
  });

  test("homepage shows recent writing once posts are published", async ({
    page,
  }) => {
    await page.goto(`${PROD}/`);
    await expect(
      page.getByRole("heading", { name: "Recent writing" }),
    ).toBeVisible();

    await page.goto(`${DEV}/`);
    await expect(
      page.getByRole("heading", { name: "Recent writing" }),
    ).toBeVisible();
  });

  test("production RSS feed includes published items, no drafts", async ({
    request,
  }) => {
    const response = await request.get(`${PROD}/feed.xml`);
    expect(response.status()).toBe(200);

    const body = await response.text();
    expect(body).toContain("<rss");
    expect((body.match(/<item>/g) ?? []).length).toBe(18);
    expect(body).not.toContain("we-gotta-stop-calling-it-community");
  });

  test("dev RSS feed includes items with full content", async ({ request }) => {
    const response = await request.get(`${DEV}/feed.xml`);
    const body = await response.text();

    expect((body.match(/<item>/g) ?? []).length).toBe(20);
    expect(body).toContain("content:encoded");
  });

  test("sitemap reflects publication state", async ({ request }) => {
    const prodBody = await (await request.get(`${PROD}/sitemap.xml`)).text();
    expect(prodBody).toContain("<urlset");
    expect(prodBody).toContain("<loc>https://luchini.nyc/</loc>");
    expect(prodBody).not.toContain("we-gotta-stop-calling-it-community");
    expect(prodBody).toContain("disconnect-urgency-from-importance");
    expect(prodBody).toContain("are-you-part-of-a-cargo-cult");
    expect(prodBody).toContain(
      "west-meets-east-why-does-my-redbull-taste-like-tea",
    );
    expect(prodBody).toContain("your-brain-is-still-vibrating");
    expect(prodBody).toContain("the-agent-that-decided-my-engineer-was-a-bot");
    expect(prodBody).toContain("there-are-no-geniuses");
    expect(prodBody).toContain("start-believing-the-unbelievable");
    expect(prodBody).toContain("psychopaths-next-door");
    expect(prodBody).toContain("the-unhealthy-love-for-multitasking");
    expect(prodBody).toContain("imagination");
    expect(prodBody).toContain("the-art-of-decision-making");
    expect(prodBody).toContain("creative-survival");
    expect(prodBody).toContain("timeboxing-requires-brave-mentality-and-guts");
    expect(prodBody).toContain("delegation-should-be-a-sign-of-trust");
    expect(prodBody).toContain("12-things-i-learned-evangelizing-clojure-at-work");
    expect(prodBody).toContain("planning-is-a-guessing-game");
    expect(prodBody).toContain("the-email-to-everybody");
    expect(prodBody).toContain("digital-archeology");

    const devBody = await (await request.get(`${DEV}/sitemap.xml`)).text();
    expect(devBody).toContain("we-gotta-stop-calling-it-community");
  });
});

test.describe("scheduled posts (future-dated)", () => {
  // 2099-01-01-scheduled-test-fixture.md is committed on purpose: the
  // scheduling gate can only be exercised with a real future-dated post.
  test("dev archive shows the fixture with a scheduled badge", async ({
    page,
  }) => {
    await page.goto(`${DEV}/posts`);

    const card = page.locator("[data-post-card]", {
      hasText: "Scheduled Test Fixture",
    });
    await expect(card).toBeVisible();
    await expect(card.locator(".badge-info")).toHaveText("scheduled");
    // Distinct from drafts: no draft badge on a scheduled-only post
    await expect(card.locator(".badge-warning")).toHaveCount(0);
  });

  test("dev serves the fixture URL with a scheduled badge", async ({
    page,
  }) => {
    const response = await page.goto(`${DEV}/posts/scheduled-test-fixture`);
    expect(response?.status()).toBe(200);
    await expect(page.locator(".badge-info")).toHaveText("scheduled");
  });

  test("production archive excludes the fixture", async ({ page }) => {
    await page.goto(`${PROD}/posts`);

    await expect(page.locator("[data-post-card]")).toHaveCount(18);
    await expect(page.getByText("Scheduled Test Fixture")).toHaveCount(0);
    await expect(page.locator(".badge-info")).toHaveCount(0);
  });

  test("production returns 404 for the fixture URL", async ({ page }) => {
    const response = await page.goto(`${PROD}/posts/scheduled-test-fixture`);
    expect(response?.status()).toBe(404);
  });

  test("production RSS excludes the fixture, dev RSS includes it", async ({
    request,
  }) => {
    const prodFeed = await (await request.get(`${PROD}/feed.xml`)).text();
    expect(prodFeed).not.toContain("scheduled-test-fixture");
    expect((prodFeed.match(/<item>/g) ?? []).length).toBe(18);

    const devFeed = await (await request.get(`${DEV}/feed.xml`)).text();
    expect(devFeed).toContain("scheduled-test-fixture");
  });

  test("production sitemap excludes the fixture, dev sitemap includes it", async ({
    request,
  }) => {
    const prodSitemap = await (
      await request.get(`${PROD}/sitemap.xml`)
    ).text();
    expect(prodSitemap).not.toContain("scheduled-test-fixture");

    const devSitemap = await (
      await request.get(`${DEV}/sitemap.xml`)
    ).text();
    expect(devSitemap).toContain("scheduled-test-fixture");
  });
});
