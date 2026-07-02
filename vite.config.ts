import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Göreli yollar: GitHub Pages gibi alt dizinden sunulan ortamlarda da çalışır
  base: "./",
  plugins: [react(), tailwindcss()],
});
