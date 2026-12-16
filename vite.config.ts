import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
	server: {
		port: 5173,
		strictPort: true,
		proxy: {
			"/api": {
				target: "http://localhost:8000",
				changeOrigin: true,
			},
		},

		watch: {
			ignored: ["**/src-tauri/**"]
		}
	},
	plugins: [react()],
	optimizeDeps: {
		include: ["react/jsx-runtime"],
	},
	clearScreen: false,

	resolve: {
		alias: {
			"@": resolve(__dirname, "./src")
		}
	}
});
