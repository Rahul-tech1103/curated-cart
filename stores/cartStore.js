import { ref, computed } from "vue";
import { defineStore } from "pinia";

export const useCartStore = defineStore(
  "cart",
  () => {
    const items = ref([]);

    const cartItemCount = computed(() => {
      return items.value.reduce((count, item) => count + item.quantity, 0);
    });

    const cartTotal = computed(() => {
      return items.value.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
      );
    });

    function addToCart(product) {
      const existingItem = items.value.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        existingItem.quantity++;
      } else {
        items.value.push({ product: product, quantity: 1 });
      }
    }

    function removeFromCart(productId) {
      items.value = items.value.filter((item) => item.product.id !== productId);
    }

    function updateQuantity(productId, quantity) {
      const item = items.value.find((item) => item.product.id === productId);
      if (item) {
        if (quantity > 0) {
          item.quantity = quantity;
        } else {
          removeFromCart(productId);
        }
      }
    }

    function clearCart() {
      items.value.length = 0;
    }

    return {
      items,
      cartItemCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart
    };
  },
  {
    persist: true,
  }
);
