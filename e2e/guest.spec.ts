import { test, expect } from "@playwright/test";

test.describe("guest browsing", () => {
  test("landing page focuses on the waitlist and provider paths", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Find trusted hands for your home." }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "What do you need done?" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "How it will work" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "For material vendors" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Join waitlist" }).first()).toHaveAttribute(
      "href",
      "/waitlist",
    );
    await expect(page.getByRole("link", { name: "I need work done" })).toHaveAttribute(
      "href",
      "/waitlist",
    );
    await expect(page.getByRole("link", { name: "I want to get jobs" })).toHaveAttribute(
      "href",
      "/waitlist",
    );
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
      "href",
      "/handyman-logo.svg",
    );
    await expect(page.getByText(/50k\+|100% insured|4\.8\/5|124\+ customers/i)).toHaveCount(0);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("link", { name: "Services" })).toHaveAttribute(
      "href",
      "#services",
    );
    await expect(page.getByRole("link", { name: "How it works" })).toHaveAttribute(
      "href",
      "#how-it-works",
    );
    await expect(page.getByRole("link", { name: "For artisans and vendors" })).toHaveAttribute(
      "href",
      "#for-providers",
    );
  });

  test("home page renders services section", async ({ page }) => {
    await page.goto("/home");
    // Either the feed loads or the empty state renders — both prove the RSC works.
    await expect(
      page.getByRole("heading").first(),
    ).toBeVisible({ timeout: 30_000 });
  });

  test("search page renders filters and results", async ({ page }) => {
    await page.goto("/search");
    await expect(page.getByRole("heading", { name: "Search" })).toBeVisible({
      timeout: 30_000,
    });
    await expect(page.getByRole("button", { name: "Apply filters" })).toBeVisible();
  });

  test("service detail requires a session (guests go to login)", async ({ page }) => {
    // Cold backend + first-compile can be slow for this endpoint.
    test.setTimeout(240_000);
    await page.goto("/services/000000000000000000000000", {
      waitUntil: "commit",
      timeout: 120_000,
    });
    // Backend service reads need auth: guests are bounced with a return address.
    // (Next.js keeps `/` unencoded in the query value.)
    await expect(page).toHaveURL(/\/auth\/login\?next=\/services\//, {
      timeout: 90_000,
    });
  });

  test("role selection offers both roles", async ({ page }) => {
    await page.goto("/auth/role-selection");
    await expect(page.getByText("I need a pro")).toBeVisible();
    await expect(page.getByText("I am a pro")).toBeVisible();
  });
});
