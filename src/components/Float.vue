<template>
  <div
    ref="floatingWrapper"
    class="fixed z-50 cursor-grab"
    :style="{ top: top + 'px', right: right + 'px' }"
    @mousedown="startDrag"
    @click="handleClick"
  >
    <slot :is-dragging="isDragging" :moved="moved"></slot>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from "vue";

interface Props {
	initialTop?: number;
	initialRight?: number;
	dragThreshold?: number;
}

const props = withDefaults(defineProps<Props>(), {
	initialTop: 200,
	initialRight: 20,
	dragThreshold: 5,
});

const emit = defineEmits<{
	click: [event: MouseEvent, moved: boolean];
}>();

const floatingWrapper = ref<HTMLElement | null>(null);
const top = ref(props.initialTop);
const right = ref(props.initialRight);

let isDragging = false;
let moved = false;
let startY = 0;
let startTop = 0;

function startDrag(event: MouseEvent) {
	isDragging = true;
	moved = false;
	startY = event.clientY;
	startTop = top.value;
	document.body.style.userSelect = "none";
}

function onDrag(event: MouseEvent) {
	if (!isDragging) return;

	const deltaY = event.clientY - startY;

	// 超过阈值才认为是拖动
	if (Math.abs(deltaY) > props.dragThreshold) {
		moved = true;
	}

	let newTop = startTop + deltaY;

	// 限制在窗口范围内
	const windowHeight = window.innerHeight;
	const btnHeight = floatingWrapper.value?.offsetHeight || 0;
	newTop = Math.max(0, Math.min(newTop, windowHeight - btnHeight));

	top.value = newTop;
}

function stopDrag() {
	isDragging = false;
	document.body.style.userSelect = "";
}

function handleClick(event: MouseEvent) {
	emit("click", event, moved);
}

onMounted(() => {
	document.addEventListener("mousemove", onDrag);
	document.addEventListener("mouseup", stopDrag);
});

onBeforeUnmount(() => {
	document.removeEventListener("mousemove", onDrag);
	document.removeEventListener("mouseup", stopDrag);
});
</script>