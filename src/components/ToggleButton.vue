<template>
  <Button
    class="rounded-full w-9 h-9 flex items-center justify-center p-0"
    :variant="isActive ? 'outline' : 'destructive'"
    @click="isActive = !isActive"
  >
    <Power v-if="isActive" />
    <PowerOff v-if="!isActive" />
  </Button>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Power, PowerOff } from "lucide-vue-next";
let isActive = ref(false);
</script>
