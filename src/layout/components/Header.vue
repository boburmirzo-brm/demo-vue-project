<template>
  <header class="border-b border-gray-300 bg-white sticky top-0 left-0 z-50">
    <nav class="container h-16 flex items-center">
      <div class="flex-1">
        <router-link class="font-bold text-xl" to="/">Vue - B R M</router-link>
      </div>
      <ul
        class="flex gap-8 max-[600px]:fixed max-[600px]:w-full max-[600px]:h-12 max-[600px]:bg-white max-[600px]:items-center max-[600px]:justify-evenly max-[600px]:border-t max-[600px]:border-gray-300 bottom-0 left-0"
      >
        <li class="min-[600px]:hidden">
          <router-link to="/">
            <House />
          </router-link>
        </li>
        <li>
          <router-link to="/shop">
            <ShoppingBag />
          </router-link>
        </li>
        <li>
          <router-link to="/wishlist">
            <Heart />
          </router-link>
        </li>
        <li>
          <router-link to="/cart">
            <ShoppingCart />
          </router-link>
        </li>
      </ul>
    </nav>
  </header>
</template>
<script setup lang="ts">
import { Heart, House, ShoppingBag, ShoppingCart } from "lucide-vue-next";
</script>
<style></style>
