<template>
  <div>
    <Hero title="Home" />
    <Loading v-if="loading" />
    <ProductView v-if="data?.products" :data="data?.products" title="New Products" />
  </div>
</template>
<script setup lang="ts">
import Hero from "../../shared/components/hero/Hero.vue";
import ProductView from "../../shared/components/product-view/ProductView.vue";
import Loading from "../../shared/components/loading/Loading.vue";
import { useFetch } from "../../shared/composables/useFetch";
import type { IResponseProduct } from "../../shared/types";
const { data, loading } = useFetch<IResponseProduct>("products", {limit:10, skip:0});
</script>
<style></style>
