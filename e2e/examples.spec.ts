import { test, expect } from "@playwright/test";

test.describe("examples page", () => {
  // 1 — happy path
  test.describe("1 — happy path", () => {
    test("renders 4 example cards", async ({ page }) => {
      await page.goto("/examples");

      const grid = page.getByTestId("examples-grid");
      await expect(grid).toBeVisible();

      const cards = grid.locator("> *");
      await expect(cards).toHaveCount(4);

      await page.screenshot({ path: "qa/screenshots/examples-initial.png" });
      await expect(page).toHaveScreenshot("examples-initial.png");
    });

    test("'See examples' nav link on home navigates to /examples", async ({
      page,
    }) => {
      await page.goto("/");

      const link = page.getByRole("link", { name: "See examples" });
      await expect(link).toBeVisible();
      await link.click();

      await page.waitForURL(/\/examples/);
      expect(new URL(page.url()).pathname).toBe("/examples");
    });

    test("'Start here' on examples navigates to /", async ({ page }) => {
      await page.goto("/examples");

      const link = page.getByRole("link", { name: "Start here" });
      await expect(link).toBeVisible();
      await link.click();

      await expect(page).toHaveURL(/\/$/);
      expect(new URL(page.url()).pathname).toBe("/");
    });
  });

  // N/A (2 — error states): static page, no API calls, no error paths exist.
  test.describe("2 — error states", () => {});

  // N/A (3 — empty state): always renders 4 hardcoded cards, no empty path.
  test.describe("3 — empty state", () => {});

  // N/A (4 — auth edge): no authentication in this product.
  test.describe("4 — auth edge", () => {});

  // 5 — input edge
  test.describe("5 — input edge", () => {
    test("mobile viewport (375px) — cards stack single column", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto("/examples");

      const grid = page.getByTestId("examples-grid");
      await expect(grid).toBeVisible();

      const cards = grid.locator("> *");
      await expect(cards).toHaveCount(4);

      // Verify single-column layout: all cards share same left offset
      const boxes = await cards.evaluateAll((els) =>
        els.map((el) => el.getBoundingClientRect().left),
      );
      const uniqueLeftPositions = new Set(boxes.map(Math.round));
      expect(uniqueLeftPositions.size).toBe(1);

      await page.screenshot({ path: "qa/screenshots/examples-mobile.png" });
      await expect(page).toHaveScreenshot("examples-mobile.png");
    });

    test("desktop viewport (1024px) — renders 2-column grid", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1024, height: 768 });
      await page.goto("/examples");

      const grid = page.getByTestId("examples-grid");
      await expect(grid).toBeVisible();

      const cards = grid.locator("> *");
      await expect(cards).toHaveCount(4);

      // Verify 2-column layout: cards appear in 2 distinct left positions
      const boxes = await cards.evaluateAll((els) =>
        els.map((el) => el.getBoundingClientRect().left),
      );
      const uniqueLeftPositions = new Set(boxes.map(Math.round));
      expect(uniqueLeftPositions.size).toBe(2);

      await page.screenshot({ path: "qa/screenshots/examples-desktop.png" });
      await expect(page).toHaveScreenshot("examples-desktop.png");
    });

    test("no pre or code elements in any card", async ({ page }) => {
      await page.goto("/examples");

      const grid = page.getByTestId("examples-grid");
      const preCount = await grid.locator("pre").count();
      const codeCount = await grid.locator("code").count();

      expect(preCount).toBe(0);
      expect(codeCount).toBe(0);
    });
  });
});
