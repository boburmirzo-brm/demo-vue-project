import { defineStore } from "pinia";
import type { IProduct } from "../shared/types";

export const useWishlistStore = defineStore("wishlist", {
  state: () => ({
    wishlist: JSON.parse(localStorage.getItem("wishlist") || "[]") || [] as IProduct[],
  }),
  actions: {
    toggleWishlist(payload: IProduct) {
      const index = this.wishlist.findIndex(
        (item: IProduct) => item.id === payload.id
      );
      if (index < 0) {
        this.wishlist.push(payload);
      } else {
        this.wishlist.splice(index, 1);
      }
      localStorage.setItem("wishlist", JSON.stringify(this.wishlist));
    },
  },
});
