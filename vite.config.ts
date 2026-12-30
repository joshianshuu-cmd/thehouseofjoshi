import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import viteTsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    tailwindcss(),
    viteTsconfigPaths(),
  ],
  preview: {
    allowedHosts: [
      "thehouseofjoshi.onrender.com",
      "thehouseofjoshi.vercel.app",
    ],
  },
  build: {
    outDir: "dist",
    copyPublicDir: !isSsrBuild,
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 1000,
  },
  assetsInclude: ['**/*.mov'],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  server: {
    watch: null,
  },
}));
