import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import path from "node:path";

export default defineConfig(({ envMode }) => {
  return {
    plugins: [pluginReact()],
    output: {
      assetPrefix: process.env.PUBLIC_BASE_URL,
      distPath: {
        root: `./dist/${envMode}`,
      },
    },
    source: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
