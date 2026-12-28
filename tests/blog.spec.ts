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
    await expect(page.locator("[data-post-card]")).toHaveCount(25);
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
    expect((body.match(/<item>/g) ?? []).length).toBe(20);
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
    expect(prodBody).toContain("everybody-is-a-manager-now");
    expect(prodBody).toContain("we-dont-have-a-word-for-what-models-are");
    expect(prodBody).toContain("here-to-play-not-to-function");
    expect(prodBody).toContain("mcp-first-the-agent-is-just-another-device");
    expect(prodBody).toContain("social-capital-sacrifice");
    expect(prodBody).toContain("adversarial-agents-are-our-product");
    expect(prodBody).toContain("celebrate-but-capture");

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

    await expect(page.locator("[data-post-card]")).toHaveCount(25);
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
    expect((prodFeed.match(/<item>/g) ?? []).length).toBe(20);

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

test.describe("Google Analytics 4", () => {
  test("dev mode does not inject the GA4 script", async ({ page }) => {
    await page.goto(`${DEV}/`);

    await expect(
      page.locator('script[src*="googletagmanager.com/gtag/js"]'),
    ).toHaveCount(0);
    const hasGtag = await page.evaluate(
      () => typeof (window as unknown as { gtag?: unknown }).gtag,
    );
    expect(hasGtag).toBe("undefined");
  });

  test("production tracks initial load and in-site HTMX navigations without duplicates", async ({
    page,
  }) => {
    // Keep the test hermetic and avoid sending hits to Google Analytics
    await page.route("**/googletagmanager.com/gtag/js*", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/javascript",
        body: "",
      }),
    );
    await page.route("**/google-analytics.com/**", (route) =>
      route.fulfill({ status: 204, body: "" }),
    );

    const readDataLayer = () =>
      page.evaluate(() =>
        (
          (window as unknown as { dataLayer?: IArguments[] }).dataLayer ?? []
        ).map((entry) => Array.from(entry)),
      );

    const readPageViews = async () =>
      (await readDataLayer())
        .filter((entry) => entry[0] === "event" && entry[1] === "page_view")
        .map((entry) => entry[2] as Record<string, string>);

    // 1. Initial load: GA4 tag present, config fires once, no extra manual page_view
    await page.goto(`${PROD}/`);
    await expect(
      page.locator(
        'script[src="https://www.googletagmanager.com/gtag/js?id=G-C3BX0EC0LK"]',
      ),
    ).toHaveCount(1);

    const initialDl = await readDataLayer();
    expect(
      initialDl.filter(
        (entry) => entry[0] === "config" && entry[1] === "G-C3BX0EC0LK",
      ),
    ).toHaveLength(1);
    expect(await readPageViews()).toHaveLength(0);

    // 2. Navbar click (hx-target="#main-content" + hx-select) -> /posts
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Writing" })
      .click();
    await page.waitForURL("**/posts");
    await expect.poll(async () => (await readPageViews()).length).toBe(1);
    expect((await readPageViews())[0]).toEqual({
      page_location: `${PROD}/posts`,
      page_path: "/posts",
      page_title: "Writing - Tiago Luchini",
    });

    // Clicking the current page link again does not emit a duplicate page_view
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Writing" })
      .click();
    await page.waitForTimeout(150);
    expect(await readPageViews()).toHaveLength(1);

    // 3. Boosted post card click (hx-boost body swap) -> single post
    const firstPost = page.locator("[data-post-card]").first();
    const postHref = await firstPost.getAttribute("href");
    expect(postHref).toMatch(/^\/posts\//);
    await firstPost.click();
    await page.waitForURL(`**${postHref}`);
    await expect.poll(async () => (await readPageViews()).length).toBe(2);
    const postTitle = await page.title();
    expect(postTitle).not.toBe("Writing - Tiago Luchini");
    expect((await readPageViews())[1]).toEqual({
      page_location: `${PROD}${postHref}`,
      page_path: postHref,
      page_title: postTitle,
    });

    // 4. Navbar click -> /awards
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Awards" })
      .click();
    await page.waitForURL("**/awards");
    await expect.poll(async () => (await readPageViews()).length).toBe(3);
    expect((await readPageViews())[2]).toEqual({
      page_location: `${PROD}/awards`,
      page_path: "/awards",
      page_title: "Awards - Tiago Luchini",
    });

    // 5. Browser back (htmx:historyRestore) -> single post
    await page.goBack();
    await page.waitForURL(`**${postHref}`);
    await expect.poll(async () => (await readPageViews()).length).toBe(4);
    expect((await readPageViews())[3]).toEqual({
      page_location: `${PROD}${postHref}`,
      page_path: postHref,
      page_title: postTitle,
    });

    // 6. Browser forward (htmx:historyRestore) -> /awards
    await page.goForward();
    await page.waitForURL("**/awards");
    await expect.poll(async () => (await readPageViews()).length).toBe(5);
    expect((await readPageViews())[4]).toEqual({
      page_location: `${PROD}/awards`,
      page_path: "/awards",
      page_title: "Awards - Tiago Luchini",
    });
  });

  test("hx-boost swaps do not stack duplicate htmx event listeners", async ({
    page,
  }) => {
    await page.route("**/googletagmanager.com/gtag/js*", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/javascript",
        body: "",
      }),
    );

    await page.addInitScript(() => {
      const origAdd = EventTarget.prototype.addEventListener;
      let htmxListenerCount = 0;
      EventTarget.prototype.addEventListener = function (
        ...args: Parameters<typeof origAdd>
      ) {
        if (typeof args[0] === "string" && args[0].startsWith("htmx:")) {
          htmxListenerCount++;
        }
        return origAdd.apply(this, args);
      };
      (
        window as unknown as { __getHtmxListenerCount: () => number }
      ).__getHtmxListenerCount = () => htmxListenerCount;
    });

    const getCount = () =>
      page.evaluate(() =>
        (
          window as unknown as { __getHtmxListenerCount: () => number }
        ).__getHtmxListenerCount(),
      );

    await page.goto(`${PROD}/`);
    const initialCount = await getCount();
    expect(initialCount).toBeGreaterThan(0);

    // Navbar swap
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Writing" })
      .click();
    await page.waitForURL("**/posts");

    // Full-body hx-boost swap to a post
    const firstPost = page.locator("[data-post-card]").first();
    const postHref = await firstPost.getAttribute("href");
    await firstPost.click();
    await page.waitForURL(`**${postHref}`);

    // Another boosted navigation (back to archive via navbar, then second post)
    await page
      .getByRole("navigation")
      .getByRole("link", { name: "Writing" })
      .click();
    await page.waitForURL("**/posts");
    const secondPost = page.locator("[data-post-card]").nth(1);
    const secondHref = await secondPost.getAttribute("href");
    await secondPost.click();
    await page.waitForURL(`**${secondHref}`);

    expect(await getCount()).toBe(initialCount);
  });
});
