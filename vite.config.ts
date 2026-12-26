import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const allowNoSlash: Plugin = {
  name: "allow-no-trailing-slash",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url === "/harmoni-griya-selaras") {
        req.url = "/harmoni-griya-selaras/";
      }
      next();
    });
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [allowNoSlash, react()],
  server: {
    watch: {
      usePolling: true,
    },
  },
  base: "/harmoni-griya-selaras/",
});
