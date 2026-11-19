import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

// Standalone test config so unit tests don't load the full app build plugins.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
  },
});
