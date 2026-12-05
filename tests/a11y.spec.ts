import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("WCAG 2.2 AA accessibility audit", () => {
	test("has zero axe-core violations", async ({ page }) => {
		await page.goto("/");

		const results = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
			.analyze();

		expect(results.violations).toEqual([]);
	});
});
