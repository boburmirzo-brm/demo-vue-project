<template>
  <section class="container my-10">
    <Title>{{ title }}</Title>
    <div class="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 gap-3">
      <div
        v-for="product in data"
        :key="product.id"
        class="border border-gray-300 p-3"
      >
        <div>
          <!-- <img
            @click="router.push(`/product/${product.id}`)"
            :src="product.thumbnail"
            alt=""
          /> -->
          <Image 
          @click="router.push(`/product/${product.id}`)" 
          :src="product.thumbnail"/>
        </div>
        <div>
          <h3 class="line-clamp-1 font-bold text-lg">{{ product.title }}</h3>
          <strong class="text-yellow-500">{{ product.price }} USD</strong>
          <button @click="toggleWishlist(product)">like</button>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { useRouter } from "vue-router";
import type { IProduct } from "../../types";
import Title from "../ui/Title.vue";
import { useWishlistStore } from "../../../store/wishlist";
import Image from "../image/Image.vue";
const {toggleWishlist} = useWishlistStore()

defineProps<{ data: IProduct[] , title: string}>();
const router = useRouter();

</script>
<style></style>
