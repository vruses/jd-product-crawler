import { createApp } from "vue";
import App from "./App.vue";
import "./index.css";
import "./intercept";

createApp(App).mount(
	(() => {
		const appHost = document.createElement("div");
		document.documentElement.appendChild(appHost);

		return appHost;
	})(),
);
