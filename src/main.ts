import { createApp } from "vue";
import App from "./App.vue";

createApp(App).mount(
	(() => {
		// 包一层shadowRoot
		const appHost = document.createElement("div");
		appHost.id = "jd-product-crawler";
		const shadowRoot = appHost.attachShadow({ mode: "open" });
		const appContainer = document.createElement("div");
		shadowRoot.appendChild(appContainer);
		document.documentElement.appendChild(appHost);

		return appContainer;
	})(),
);
