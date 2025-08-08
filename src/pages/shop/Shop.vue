<template>
  <Hero title="Shop" />
  <Loading v-if="loading" />
  <ProductView v-if="data?.products" :data="data?.products" title="All Products"/>
  <div>
    <v-pagination :length="total" v-model="page"></v-pagination>
  </div>
</template>
<script setup lang="ts">
import { computed, ref, watch } from "vue";
import Hero from "../../shared/components/hero/Hero.vue";
import Loading from "../../shared/components/loading/Loading.vue";
import ProductView from "../../shared/components/product-view/ProductView.vue";
import { useFetch } from "../../shared/composables/useFetch";
import type { IResponseProduct } from "../../shared/types";
const page = ref(0);
const total = ref(1);
const params = computed(() => ({
  skip: (page.value - 1) * 10,
  limit: 10,
}));

const { data, loading } = useFetch<IResponseProduct>("products", params);

watch(data, () => {
  total.value = data.value?.total ? Math.ceil(data.value?.total / 10) : 1;
});
</script>
<style></style>
