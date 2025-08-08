<template>
  <Loading v-if="loading" />
  <div class="container my-10">
    <div class="grid md:grid-cols-2">
      <div>
        <img :src="data?.images[0]" alt="" />
      </div>
      <div>
        <h1 class="text-3xl font-bold">{{ data?.title }}</h1>
        <strong class="block my-4 text-2xl text-yellow-500">{{ data?.price }} USD</strong>
        <p>{{ data?.description }}</p>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useRoute } from "vue-router";
import { useFetch } from "../../shared/composables/useFetch";
import Loading from "../../shared/components/loading/Loading.vue";
import type { IProduct } from "../../shared/types";
import { onMounted } from "vue";
const {
  params: { id },
} = useRoute();
onMounted(()=>{
  window.scrollTo(0,0)
})
const { data, loading } = useFetch<IProduct>(`products/${id}`);
</script>
<style></style>
