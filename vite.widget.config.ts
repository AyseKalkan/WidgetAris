import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: {
    emptyOutDir: false,
    lib: {
      entry: "src/widget.tsx",
      name: "ArisAsistanWidget",
      formats: ["iife"],
      fileName: () => "aris-asistan-widget.js",
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'anima-project.css';
          }
          return assetInfo.name || 'asset-[hash][extname]';
        },
        globals: {
          react: "React",
          "react-dom/client": "ReactDOMClient",
        },
      },
    },
  },
});


