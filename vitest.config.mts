import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    // Jen čistá logika, DOM není potřeba.
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // Odpočet dnů počítá v čase prohlížeče – testy běží v čase dódža, ať vyjdou stejně i v CI (UTC).
    env: { TZ: "Europe/Prague" },
  },
});
