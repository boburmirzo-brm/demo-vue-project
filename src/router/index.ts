import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "../layout/MainLayout.vue";
import Home from "../pages/home/Home.vue";
import Shop from "../pages/shop/Shop.vue";
import Wishlist from "../pages/wishlist/Wishlist.vue";
import Cart from "../pages/cart/Cart.vue";
import ProductDetail from "../pages/product/ProductDetail.vue";
import NotFound from "../pages/not-found/NotFound.vue";

const routes = [
  {
    path: "/",
    component: MainLayout,
    children: [
      { path: "/", component: Home },
      { path: "/shop", component: Shop },
      { path: "/wishlist", component: Wishlist },
      { path: "/cart", component: Cart },
      { path: "/product/:id", component: ProductDetail },
    ],
  },
  { path: "/:pathMatch(.*)*", name: "NotFound", component: NotFound },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
