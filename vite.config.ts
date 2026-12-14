import adapter from "@sveltejs/adapter-static"
import { sveltekit } from "@sveltejs/kit/vite"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

// SvelteKit rejects values that are not "" or "/path".
const basePath = process.env.BASE_PATH as "" | `/${string}` | undefined

export default defineConfig(({ command, isPreview }) => ({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
			},
			adapter: adapter({ fallback: "404.html" }),
			paths: {
				base: command === "serve" && !isPreview ? "" : basePath,
			},
		}),
	],
}))
