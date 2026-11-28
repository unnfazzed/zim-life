import { defineConfig } from "vite";

export default defineConfig({
  build: {
    target: "es2020", // older Android WebViews inside WhatsApp/TikTok/Facebook
    sourcemap: true,
  },
});
