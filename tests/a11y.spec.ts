import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("WCAG 2.2 AA accessibility audit", () => {
	test("has zero axe-core violations in light mode", async ({ page }) => {
		await page.emulateMedia({ colorScheme: "light" });
		await page.goto("/");

		const results = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
			.analyze();

		expect(results.violations).toEqual([]);
	});

	test("has zero axe-core violations in warm candlelight dark mode", async ({ page }) => {
		await page.emulateMedia({ colorScheme: "dark" });
		await page.goto("/");

		const results = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
			.analyze();

		expect(results.violations).toEqual([]);
	});
});
