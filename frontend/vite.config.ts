import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { cpSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function copyCesiumAssets() {
  return {
    name: "copy-cesium-assets",
    buildStart() {
      const source = resolve("node_modules/cesium/Build/Cesium");
      const destination = resolve("public/cesium");

      if (!existsSync(source)) {
        throw new Error(`Cesium assets not found at ${source}`);
      }

      cpSync(source, destination, { recursive: true });
    },
  };
}

export default defineConfig({
  plugins: [copyCesiumAssets(), react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  define: {
    CESIUM_BASE_URL: JSON.stringify("/cesium"),
  },
  server: {
    watch: {
      ignored: ["**/public/cesium/**"],
    },
  },
  build: {
    rollupOptions: {
      external: [],
    },
  },
});
