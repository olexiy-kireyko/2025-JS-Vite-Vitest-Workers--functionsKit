import { defineConfig } from "vite";

export default defineConfig({
  test: {
    environment: "node",
    reporter: "verbose",
  },
});
