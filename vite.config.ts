import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const apiTarget = env.VITE_API_BASE_URL || "http://localhost:8090";

  return {
    plugins: [react()],
    server: {
      proxy: {
        "/auth": {
          target: apiTarget,
          changeOrigin: true,
        },
        "/api": {
          target: apiTarget,
          changeOrigin: true,
        },
        "/transactions/": {
          target: apiTarget,
          changeOrigin: true,
        },
        "/notification/": {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
  };
});
