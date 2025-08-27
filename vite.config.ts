import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import monkey from "vite-plugin-monkey";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// https://vitejs.dev/config/
export default defineConfig({
	resolve: {
		alias: {
			"@": resolve(__dirname, "src"),
		},
	},
	plugins: [
		vue(),
		tailwindcss(),
		monkey({
			entry: "src/main.ts",
			userscript: {
				name: "jd",
				version: "1.2.4",
				description:
					"通过拦截一些特定 Bilibili 接口请求或响应，让你的体验能够像登录用户一样丝滑",
				grant: "none",
				namespace: "vruses",
				match: ["*://vcpps.jd.com/sub_itemleft/price/initPriceListPage"],
				"run-at": "document-start",
			},
			server: { open: false },
		}),
	],
});
