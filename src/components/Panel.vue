<script setup lang="ts">
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
</script>

<template>
  <Popover data-side="left">
    <PopoverTrigger as-child>
      <slot name="trigger"></slot>
    </PopoverTrigger>
    <PopoverContent class="w-80" side="left">
      hello
    </PopoverContent>
  </Popover>
</template>