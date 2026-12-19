import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5180,
    strictPort: true,
    // Native file watching crashed the dev server on Windows (EBUSY on src/components)
    // while files were being saved; polling avoids it.
    watch: { usePolling: true, interval: 300 },
  },
});
