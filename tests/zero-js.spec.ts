import { expect, test } from "@playwright/test";

// Explicitly run every assertion in this suite with JavaScript disabled.
test.use({ javaScriptEnabled: false });

test.describe("Zero-JS static functionality", () => {
	test("ships no executable client scripts and renders core landmarks", async ({ page }) => {
		const response = await page.goto("/");
		expect(response?.status()).toBe(200);

		const executableScripts = page.locator(
			'script:not([type="application/ld+json"])',
		);
		await expect(executableScripts).toHaveCount(0);

		await expect(page.locator("header.site-header")).toBeVisible();
		await expect(page.locator("main#main-content")).toBeVisible();
		await expect(page.locator("footer.site-footer")).toBeVisible();
		await expect(page.locator("h1")).toContainText("pregnancy, birth, and beyond");
	});

	test("has no horizontal overflow and loads all images cleanly", async ({ page }, testInfo) => {
		await page.goto("/");

		// Scroll through the page so lazy images load for verification
		const images = page.locator("main img");
		const count = await images.count();
		expect(count).toBeGreaterThanOrEqual(4);

		for (let i = 0; i < count; i++) {
			const img = images.nth(i);
			await img.scrollIntoViewIfNeeded();
			await expect(img).toBeVisible();
			const alt = await img.getAttribute("alt");
			expect(alt?.trim().length).toBeGreaterThan(0);
		}

		// Verify zero horizontal overflow using bounding box check
		const bodyBox = await page.locator("body").boundingBox();
		const viewport = page.viewportSize();
		expect(bodyBox).not.toBeNull();
		expect(viewport).not.toBeNull();
		expect(bodyBox!.width).toBeLessThanOrEqual(viewport!.width + 1);

		// Scroll back to top so sticky header sits cleanly at the top in full-page screenshots
		await page.locator("#top").scrollIntoViewIfNeeded();

		await page.screenshot({
			path: `test-results/visual-${testInfo.project.name}.png`,
			fullPage: true,
		});
	});

	test("toggles native HTML popover mobile drawer without JS", async ({ page }, testInfo) => {
		test.skip(testInfo.project.name !== "mobile", "Mobile drawer only shown on small viewports");

		await page.goto("/");

		const openBtn = page.getByRole("button", { name: "Open navigation menu" });
		const drawer = page.locator("#mobile-nav");
		const closeBtn = page.getByRole("button", { name: "Close navigation menu" });

		await expect(openBtn).toBeVisible();
		await expect(drawer).toBeHidden();

		await openBtn.click();
		await expect(drawer).toBeVisible();
		await expect(drawer.getByRole("link", { name: "Your Journey" })).toBeVisible();

		await closeBtn.click();
		await expect(drawer).toBeHidden();
	});

	test("toggles chapter and FAQ <details> disclosures without JS", async ({ page }) => {
		await page.goto("/");

		const prenatalDetails = page.locator("details.chapter__details").first();
		const prenatalSummary = prenatalDetails.locator("summary");

		await expect(prenatalDetails).not.toHaveAttribute("open", "");
		await prenatalSummary.click();
		await expect(prenatalDetails).toHaveAttribute("open", "");

		const firstFaq = page.locator('#faq details[name="faq"]').first();
		const secondFaq = page.locator('#faq details[name="faq"]').nth(1);

		await firstFaq.locator("summary").click();
		await expect(firstFaq).toHaveAttribute("open", "");

		// Native exclusive accordion via details[name="faq"]
		await secondFaq.locator("summary").click();
		await expect(secondFaq).toHaveAttribute("open", "");
		await expect(firstFaq).not.toHaveAttribute("open", "");
	});

	test("switches to Warm Candlelight dark mode without JS", async ({ page }, testInfo) => {
		await page.goto("/");

		const darkLabel = page.locator('label[for="theme-dark"]');
		await darkLabel.scrollIntoViewIfNeeded();
		await darkLabel.click();

		await expect(page.locator("#theme-dark")).toBeChecked();
		await expect(page.locator("body")).toHaveCSS("background-color", "rgb(27, 22, 21)");

		if (testInfo.project.name === "desktop") {
			await page.locator("#top").scrollIntoViewIfNeeded();
			await page.screenshot({
				path: "test-results/visual-desktop-dark.png",
				fullPage: true,
			});
		}
	});

	test("serves valid contact mailto, robots.txt, and sitemap.xml", async ({ page, request }) => {
		await page.goto("/");

		const mailtoLink = page.locator('#contact a[href^="mailto:"]').first();
		await expect(mailtoLink).toHaveAttribute(
			"href",
			/^mailto:contact@momentum-birth\.com/,
		);

		const robotsRes = await request.get("/robots.txt");
		expect(robotsRes.status()).toBe(200);
		expect(await robotsRes.text()).toContain("Sitemap: https://momentum-birth.com/sitemap.xml");

		const sitemapRes = await request.get("/sitemap.xml");
		expect(sitemapRes.status()).toBe(200);
		expect(await sitemapRes.text()).toContain("<loc>https://momentum-birth.com/</loc>");
	});
});
