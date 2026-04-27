import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { visualizer } from "rollup-plugin-visualizer";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  build: {
    // Production build optimization
    target: "ES2020",
    minify: "terser",
    sourcemap: mode === "production" ? "hidden" : true,
    terserOptions: {
      compress: {
        drop_console: mode === "production",
        drop_debugger: mode === "production",
      },
    },
    // Code splitting for better caching
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          "react-vendor": [
            "react",
            "react-dom",
            "react-router-dom",
            "react-hook-form",
          ],
          "ui-vendor": [
            "@radix-ui/react-dialog",
            "@radix-ui/react-dropdown-menu",
            "@radix-ui/react-tabs",
            "@radix-ui/react-tooltip",
          ],
          "chart-vendor": ["recharts"],
          "utils-vendor": [
            "@tanstack/react-query",
            "zod",
            "date-fns",
            "sonner",
          ],
        },
      },
    },
    // Optimize chunks
    chunkSizeWarningLimit: 500,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    // Bundle analyzer for production
    mode === "production" && visualizer({ open: false }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  // Environment variable prefix
  envPrefix: "VITE_",
}));
