// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		"@nuxt/a11y",
		"@nuxt/eslint",
		"@nuxt/hints",
		"@nuxt/test-utils",
		"@nuxtjs/google-fonts",
	],
	devtools: { enabled: true },
	app: {
		head: {
			title: "Momentum Birth & Rebirth | Doula Care & Support",
			htmlAttrs: {
				lang: "en",
			},
			meta: [
				{ charset: "utf-8" },
				{ name: "viewport", content: "width=device-width, initial-scale=1" },
				{
					name: "description",
					content: "Nurturing, empowering doula support in Amsterdam and the Netherlands. Guiding you through prenatal preparation, continuous labor support, and postpartum care.",
				},
			],
			link: [
				{ rel: "icon", type: "image/svg+xml", href: "/logo.svg" },
			],
		},
	},
	css: ["~/assets/css/main.css"],
	features: {
		inlineStyles: false,
	},
	compatibilityDate: "2025-07-15",
	nitro: {
		prerender: {
			crawlLinks: true,
			routes: ["/"],
		},
		hooks: {
			"prerender:init": async (nitro) => {
				const { copyPublicAssets } = await import("nitropack");
				await copyPublicAssets(nitro);
			},
		},
	},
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
			"Lora": {
				wght: [400, 500, 600, 700],
				ital: [400, 500],
			},
			"Plus+Jakarta+Sans": {
				wght: [400, 500, 600, 700],
			},
			"Dosis": {
				wght: "200..800",
			},
		},
		preload: true,
		display: "swap",
	},
});
