import { defineConfig } from "vite";
import type { Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { copyFileSync, mkdirSync } from "node:fs";
import path from "node:path";

let outputDirectory = "";

const githubPagesFallback: Plugin = {
  name: "github-pages-spa-fallback",
  apply: "build",
  configResolved(config) {
    outputDirectory = config.build.outDir;
  },
  closeBundle() {
    const indexPath = path.join(outputDirectory, "index.html");
    copyFileSync(
      indexPath,
      path.join(outputDirectory, "404.html")
    );
    const servicesDirectory = path.join(outputDirectory, "services");
    mkdirSync(servicesDirectory, { recursive: true });
    copyFileSync(indexPath, path.join(servicesDirectory, "index.html"));
  },
};

export default defineConfig(({ command }) => {
  const base =
    process.env.VITE_BASE_PATH ||
    (command === "build" ? "/AIOMGroupTest/" : "/");

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      viteSingleFile({ overrideConfig: { base } }),
      githubPagesFallback,
    ],
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },
    server: {
      host: true,
      port: 5173,
      strictPort: false,
    },
    build: {
      outDir: "dist",
      sourcemap: false,
    },
  };
});
