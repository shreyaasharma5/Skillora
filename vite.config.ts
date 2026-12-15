import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ mode }) => {
  // Make the server-only Gemini key available to local TanStack Start handlers.
  // On Vercel, production environment variables are supplied by the platform.
  // Never expose GEMINI_API_KEY through a VITE_ variable.
  const env = loadEnv(mode, process.cwd(), "");
  if (!process.env.GEMINI_API_KEY && env.GEMINI_API_KEY) {
    process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
  }

  return {
    plugins: [
      tanstackStart({
        server: { entry: "server" },
      }),
      nitro(),
      react(),
      tailwindcss(),
      tsconfigPaths(),
    ],
    resolve: {
      dedupe: ["react", "react-dom"],
      tsconfigPaths: true,
    },
    optimizeDeps: {
      include: ["react", "react-dom", "react-dom/client"],
    },
  };
});
