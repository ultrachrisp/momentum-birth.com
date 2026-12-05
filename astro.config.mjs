// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://momentum-birth.com",
	output: "static",
	i18n: {
		defaultLocale: "en",
		locales: ["en", "nl"],
		routing: {
			prefixDefaultLocale: false,
		},
	},
	build: {
		inlineStylesheets: "always",
	},
});
