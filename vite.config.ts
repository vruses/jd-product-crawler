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
		vue() as any,
		tailwindcss(),
		monkey({
			entry: "src/main.ts",
			userscript: {
				name: "jd-product-crawler",
				version: "1.0.0",
				description: "采集京东表格数据",
				grant: "none",
				namespace: "vruses",
				match: [
					"*://vcpps.jd.com/sub_itemleft/price/initPriceListPage",
					"*://www.baidu.com/*",
				],
				"run-at": "document-start",
			},
			server: { open: false },
		}),
	],
});
