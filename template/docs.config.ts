import { defineConfig } from "pzzadocs";

export default defineConfig({
  title: "My Docs",
  description: "Documentation built with PzzaDocs and Next.js.",
  contentDir: "content/docs",
  baseUrl: "/docs",
  nav: {
    links: [
      { text: "Overview", href: "/docs" },
      { text: "Writing", href: "/docs/writing/pages", activePrefix: "/docs/writing" },
    ],
  },
  search: { enabled: true },
});
