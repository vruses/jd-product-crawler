import { ref, watch } from "vue";
import { startTask, stopTask } from "@/task";

export const isActive = ref(false);
export function activeChange() {
	isActive.value = !isActive.value;
}
watch(
	() => isActive.value,
	(value) => {
		if (value) {
			try {
				startTask();
			} catch {
				setTimeout(() => {
					isActive.value = false;
				}, 1000);
			}
		} else {
			stopTask();
		}
	},
);
