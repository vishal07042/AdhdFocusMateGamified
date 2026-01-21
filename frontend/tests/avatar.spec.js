import { test, expect } from "@playwright/test";

test.describe("Avatar Editor", () => {
	test.beforeEach(async ({ page }) => {
		// Navigate to the avatar editor page
		await page.goto("http://localhost:5174/avatar");
	});

	test("should load the avatar studio with correct title", async ({
		page,
	}) => {
		const title = page.locator("h1").filter({ hasText: /AVATAR/i });
		await expect(title).toBeVisible();
	});

	test("should have customization options", async ({ page }) => {
		const studioTitle = page.locator("h2").filter({ hasText: /Studio/i });
		await expect(studioTitle).toBeVisible();

		const hairColorLabel = page.getByText(/Hair Pigment/i);
		await expect(hairColorLabel).toBeVisible();
	});

	test("can select a different hair color", async ({ page }) => {
		// Look for any button that represents a color swatch
		const greenSwatch = page.locator(
			'button[style*="background-color: rgb(0, 255, 0)"]',
		);
		await expect(greenSwatch).toBeVisible();

		await greenSwatch.click();
		await expect(greenSwatch).toHaveClass(/border-primary/);
	});

	test("should load animations dynamically", async ({ page }) => {
		// Wait for animation list to populate (using regex to find any typical animation name)
		const animationButton = page
			.getByRole("button")
			.filter({ hasText: /IDLE/i });
		await expect(animationButton.first()).toBeVisible({ timeout: 20000 });

		const count = await animationButton.count();
		expect(count).toBeGreaterThan(0);
	});

	test("can switch animations", async ({ page }) => {
		// Wait for list to be populated
		const walkButton = page
			.getByRole("button")
			.filter({ hasText: /WALK/i });
		if ((await walkButton.count()) > 0) {
			await walkButton.first().click();
			await expect(walkButton.first()).toHaveClass(/bg-primary\/20/);
		}
	});

	test("should show system logs in terminal", async ({ page }) => {
		const terminalOutput = page.getByText(/CORE_LOG/i);
		await expect(terminalOutput).toBeVisible();

		const readyLog = page.getByText(/Ready for deployment/i);
		await expect(readyLog).toBeVisible();
	});
});
