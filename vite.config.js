import { defineConfig } from "vite";
import { resolve } from "node:path";
import { readFileSync } from "node:fs";

// Replaces <!-- include:partials/header.html --> with that file's contents
function htmlPartials() {
  return {
    name: "html-partials",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html.replace(/<!--\s*include:(.+?)\s*-->/g, (_, file) =>
          readFileSync(resolve(__dirname, file.trim()), "utf-8"),
        );
      },
    },
    // Reload the page when a partial is edited
    handleHotUpdate({ file, server }) {
      if (file.includes("/partials/")) server.ws.send({ type: "full-reload" });
    },
  };
}

export default defineConfig({
  plugins: [htmlPartials()],
  server: { watch: { usePolling: true, interval: 300 } }, // only needed when the project is on /mnt/c
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        projects: resolve(__dirname, "projects.html"),
        about: resolve(__dirname, "about.html"),
        contact: resolve(__dirname, "contact.html"),
      },
    },
  },
});
