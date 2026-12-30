import path from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const alias = { "@": path.resolve(import.meta.dirname, "src") };

export default defineConfig({
  test: {
    projects: [
      { resolve: { alias }, test: { name: "unit", environment: "node", include: ["src/**/*.test.ts"] } },
      {
        plugins: [react()],
        resolve: { alias },
        test: { name: "component", environment: "jsdom", include: ["src/**/*.test.tsx"], setupFiles: ["tests/setup-component.ts"] },
      },
    ],
  },
});
