import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "harrys-it-website",
    compatibilityDate: "2026-12-30",
    // Aktivera först när zonen harrys-it.com är aktiv i Cloudflare:
    // domains: ["harrys-it.com", "www.harrys-it.com"],
  },
});
