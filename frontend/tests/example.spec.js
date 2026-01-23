import { test, expect } from "@playwright/test";

test("setup page has title", async ({ page }) => {
	await page.goto("/");

	// Expect a title "to contain" a substring.
	await expect(page).toHaveTitle(/Vite \+ React/);
});

test("can navigate to a room", async ({ page }) => {
	await page.goto("/");

	// Click the join room link.
	await page.getByRole("link", { name: "Join Room 123" }).click();

	// Expects URL to contain room id
	await expect(page).toHaveURL(/.*room\/123/);

	// Expect to see "Room: 123" heading
	await expect(
		page.getByRole("heading", { name: "Room: 123" }),
	).toBeVisible();
});
