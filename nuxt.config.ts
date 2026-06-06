// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		"@nuxt/a11y",
		"@nuxt/eslint",
		"@nuxt/hints",
		"@nuxt/image",
		"@nuxt/test-utils",
		"@nuxtjs/google-fonts",
	],
	devtools: { enabled: true },
	app: {
		head: {
			title: "Momentum Birth",
			htmlAttrs: {
				lang: "en",
			},
		},
	},
	css: ["~/assets/css/main.css"],
	features: {
		inlineStyles: false,
	},
	compatibilityDate: "2025-07-15",
	eslint: {
		config: {
			stylistic: {
				semi: true,
				quotes: "double",
				commaDangle: "always-multiline",
				indent: "tab",
			},
		},
	},
	googleFonts: {
		families: {
			Dosis: {
				wght: "200..800",
			},
		},
		preload: true,
	},
	image: {
		dir: "assets/img",
		quality: 80,
		format: ["webp"],
	},
});
