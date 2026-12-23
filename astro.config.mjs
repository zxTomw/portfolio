import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.zxtomw.com",
  devToolbar: { enabled: false },
  server: {
    allowedHosts: process.env.CODEX_PREVIEW_HOST ? [process.env.CODEX_PREVIEW_HOST] : [],
  },
});
