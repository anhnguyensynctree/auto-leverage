import { test, expect } from "@playwright/test";

const MOCK_CLASSIFY = {
  data: { components: ["train"], confidence: 0.9 },
  error: null,
};

const MOCK_CONVERSE_Q1 = {
  data: {
    done: false,
    question: "What are you optimising?",
    options: [
      "Loss function",
      "Learning rate",
      "Something else — I'll describe it",
    ],
  },
  error: null,
};

const MOCK_CONVERSE_DONE = {
  data: {
    done: true,
    components: ["train"],
    useCase: "reduce cart abandonment for small online shop",
    confidence: 0.9,
  },
  error: null,
};

const MOCK_OUTPUT = {
  data: {
    component_names: ["Model Trainer"],
    guide_steps: ["Step 1: Install the autoresearch repo"],
    llm_prompt: "Your prompt here",
  },
  error: null,
};

test.describe("full happy path", () => {
  test("complete user journey", async ({ page }) => {
    // ── Mocks ──────────────────────────────────────────────────────────────
    await page.route("**/api/classify", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(MOCK_CLASSIFY),
      }),
    );

    // Serve Q1 for initial load calls (React StrictMode fires effect twice in dev);
    // serve DONE only when the request body contains turns (user has answered).
    await page.route("**/api/converse", async (route) => {
      const postData = route.request().postDataJSON() as {
        turns?: unknown[];
      } | null;
      const hasTurns =
        Array.isArray(postData?.turns) && postData.turns.length > 0;
      const body = hasTurns ? MOCK_CONVERSE_DONE : MOCK_CONVERSE_Q1;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(body),
      });
    });

    await page.route("**/api/output", (route) =>
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(MOCK_OUTPUT),
      }),
    );

    // ── Step 1: Home ───────────────────────────────────────────────────────
    await page.goto("/");
    await page.screenshot({ path: "qa/screenshots/happy-path-home.png" });
    await expect(page).toHaveScreenshot("happy-path-home.png");

    await page
      .getByRole("textbox", { name: "Describe your goal" })
      .fill(
        "I run a small online shop and want to understand why customers add items to their cart but don't complete the purchase — I get around 80 visitors a day",
      );
    await page.getByRole("button", { name: "Analyze Goal" }).click();

    // ── Step 2: Questionnaire ──────────────────────────────────────────────
    await page.waitForURL(/\/questionnaire/);
    expect(new URL(page.url()).pathname).toBe("/questionnaire");

    // Loading spinner shows first; wait for initial converse response to render
    await expect(
      page.getByRole("heading", { name: "What are you optimising?" }),
    ).toBeVisible({ timeout: 15000 });

    await page.screenshot({
      path: "qa/screenshots/happy-path-questionnaire.png",
    });
    await expect(page).toHaveScreenshot("happy-path-questionnaire.png");

    await page
      .locator("label", { hasText: "Learning rate" })
      .click({ force: true });

    await page.getByRole("button", { name: /next/i }).click();

    // ── Step 3: Confirm ────────────────────────────────────────────────────
    await page.waitForURL(/\/confirm/);
    expect(new URL(page.url()).pathname).toBe("/confirm");

    await expect(
      page.getByText("reduce cart abandonment for small online shop", {
        exact: true,
      }),
    ).toBeVisible();

    await page.screenshot({ path: "qa/screenshots/happy-path-confirm.png" });
    await expect(page).toHaveScreenshot("happy-path-confirm.png");

    await page.getByRole("button", { name: /yes, this fits/i }).click();

    // ── Step 4: Output ─────────────────────────────────────────────────────
    await expect(page).toHaveURL(/\/output/);
    await expect(page.getByText(/step 1:/i)).toBeVisible();

    await page.screenshot({ path: "qa/screenshots/happy-path-output.png" });
    await expect(page).toHaveScreenshot("happy-path-output.png");
  });
});
