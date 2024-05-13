import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  console.log("🚀 ~ ENVIROMENTS:", env);

  return {
    plugins: [react()],
    server: {
      host: true,
    },
    build: {
      outDir: `./dist/${mode}`,
    },
    publicDir: "./public",
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
