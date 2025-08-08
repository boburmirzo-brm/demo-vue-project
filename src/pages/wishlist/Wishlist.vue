<template >
    <div v-if="!wishlist.length" class="text-center py-10">Empty</div>
    <ProductView v-else :data="wishlist" title="Wishlist"/>
</template>
<script setup lang="ts">
import ProductView from '../../shared/components/product-view/ProductView.vue';
import { useWishlistStore } from '../../store/wishlist';
const {wishlist} = useWishlistStore()
</script>
<style >
    
</style>