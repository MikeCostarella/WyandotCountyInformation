import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// GitHub Pages project site: base MUST equal "/<RepoName>/".
const BASE = "/WyandotCountyInformation/";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // registerType stays autoUpdate and injectRegister is left out on purpose:
      // src/main.jsx registers the service worker itself (fleet standard pwa-update).
      registerType: "autoUpdate",
      includeAssets: ["favicon.png", "icons/apple-touch-icon.png"],
      manifest: {
        name: "Wyandot County Information",
        short_name: "Wyandot Info",
        description:
          "A searchable directory of government, education, health, business, community, and news links across Wyandot County, Ohio.",
        theme_color: "#1e3a8a",
        background_color: "#f6f7f9",
        display: "standalone",
        orientation: "any",
        // scope + start_url MUST match the Pages base path or install/offline breaks.
        scope: BASE,
        start_url: BASE,
        icons: [
          { src: "icons/pwa-192.png", sizes: "192x192", type: "image/png" },
          { src: "icons/pwa-512.png", sizes: "512x512", type: "image/png" },
          { src: "icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,json}"],
        // og-image.png is only for link previews (Facebook, LinkedIn); the app never shows it.
        globIgnores: ["**/og-image.png"],
      },
    }),
  ],
  base: BASE,
  define: {
    // Injected at build/dev-start time; drives the footer build stamp.
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
});
