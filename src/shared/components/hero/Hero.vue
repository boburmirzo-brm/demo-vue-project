<template>
  <div class="w-full h-[300px] grid place-items-center hero">
    <h2 class="text-5xl uppercase text-white font-bold">{{ title }}</h2>
  </div>
</template>
<script setup lang="ts">
defineProps<{ title: string }>();
</script>
<style scoped>
.hero {
  background: url("../../assets/hero.jpg") no-repeat center/cover;
}
</style>
