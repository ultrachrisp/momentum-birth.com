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
  compatibilityDate: "2025-07-15",
  googleFonts: {
    families: {
      Dosis: {
        wght: "200..800",
      },
    },
    preload: true,
  },
  css: ["~/assets/css/main.css"],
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
  app: {
    head: {
      title: "Momentum Birth",
      htmlAttrs: {
        lang: "en",
      },
    },
  },
});
