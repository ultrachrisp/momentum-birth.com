// @ts-check
import { defineConfig, globalIgnores } from "eslint/config";
import eslint from "@eslint/js";
import eslintPluginAstro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default defineConfig([
	globalIgnores([
		"dist/**",
		".astro/**",
		"node_modules/**",
		"playwright-report/**",
		"test-results/**",
		".lighthouseci/**",
	]),
	eslint.configs.recommended,
	...tseslint.configs.recommended,
	...eslintPluginAstro.configs.recommended,
]);
