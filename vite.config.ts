import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Link previews (WhatsApp, LinkedIn) need a full image address.
// Vercel provides the site's domain at build time; elsewhere the path stays relative.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = domain ? `https://${domain}` : "";

export default defineConfig({
  plugins: [react(), { name: "site-url", transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", siteUrl) }],
  server: { port: 5174 },
});
