import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const config = defineCloudflareConfig();

// `npm run build` runs the OpenNext build (see package.json). OpenNext then compiles
// the Next.js app itself; pointing it at `next build` directly, instead of the
// package's `build` script, stops it from calling itself.
config.buildCommand = "npx next build";

export default config;
