import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { markdown } from "./build/markdown-plugin";

export default defineConfig({
  plugins: [markdown(), react()],
  css: {
    preprocessorOptions: {
      scss: {
        // The theme's Sass comes from AcademicPages and uses older syntax.
        quietDeps: true,
        silenceDeprecations: ["import", "global-builtin", "color-functions", "slash-div", "mixed-decls", "if-function"],
      },
    },
  },
});
