<template>
  <div>
    <img
      @click="$emit('click')"
      :src="src"
      :alt="alt"
      @load="loading = false"
    />
    <div v-if="loading" class="w-full h-[220px] bg-gray-400"></div>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const loading = ref(true);
defineProps<{ src: string; alt?: string }>();
const emit = defineEmits(["click"]);
</script>
<style lang=""></style>
