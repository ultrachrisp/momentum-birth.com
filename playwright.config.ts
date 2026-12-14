import { defineConfig } from "@playwright/test";

export default defineConfig({
	testDir: "./tests",
	fullyParallel: true,
	workers: process.env.CI ? 1 : undefined,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: "list",
	use: {
		baseURL: "http://127.0.0.1:4321",
		trace: "on-first-retry",
	},
	webServer: {
		command: "npm run preview -- --host 127.0.0.1 --port 4321 --ignore-lock",
		url: "http://127.0.0.1:4321",
		reuseExistingServer: !process.env.CI,
		timeout: 30_000,
	},
	projects: [
		{
			name: "mobile",
			use: { viewport: { width: 390, height: 844 } },
		},
		{
			name: "desktop",
			use: { viewport: { width: 1440, height: 900 } },
		},
	],
});
