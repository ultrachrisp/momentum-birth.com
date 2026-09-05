import { loadNuxt } from "nuxt/kit";

const nuxt = await loadNuxt({ cwd: "/home/ultra/Development/momentum-birth-rebirth.com" });
console.log("buildDir:", nuxt.options.buildDir);
console.log("nitro.output:", nuxt.options.nitro.output);
console.log("nitro.publicAssets:", nuxt.options.nitro.publicAssets);
console.log("app.buildAssetsDir:", nuxt.options.app.buildAssetsDir);
console.log("dir.public:", nuxt.options.dir?.public);
process.exit(0);
