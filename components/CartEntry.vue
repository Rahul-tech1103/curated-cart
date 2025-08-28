<template>
  <div
    class="bg-white rounded-lg shadow p-4 flex flex-col sm:flex-row items-center gap-4"
  >
    <div class="flex items-center gap-4 flex-grow w-full sm:w-auto">
      <img
        :src="item.product.thumbnail"
        :alt="item.product.title"
        class="w-20 h-20 object-cover rounded-md"
      />
      <div>
        <h3 class="font-bold text-gray-800">{{ item.product.title }}</h3>
        <p class="text-sm text-gray-500">
          ${{ item.product.price.toFixed(2) }}
        </p>
      </div>
    </div>

    <div class="flex items-center gap-2">
      <button
        @click="decreaseQty"
        class="bg-gray-200 hover:bg-gray-300 rounded-full w-8 h-8 flex items-center justify-center font-bold transition"
      >
        -
      </button>
      <span class="w-10 text-center font-semibold">{{ item.quantity }}</span>
      <button
        @click="increaseQty"
        class="bg-gray-200 hover:bg-gray-300 rounded-full w-8 h-8 flex items-center justify-center font-bold transition"
      >
        +
      </button>
    </div>

    <div class="w-24 text-center">
      <p class="font-extrabold text-lg text-gray-900">
        ${{ (item.product.price * item.quantity).toFixed(2) }}
      </p>
    </div>

    <button
      @click="cartStore.removeFromCart(item.product.id)"
      class="text-gray-400 hover:text-red-500 transition"
    >
      <svg
        xmlns="http://www.w.w3.org/2000/svg"
        class="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
        />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { useCartStore } from "~/stores/cartStore";
const cartStore = useCartStore();

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const increaseQty = () => {
  cartStore.updateQuantity(props.item.product.id, props.item.quantity + 1);
};

const decreaseQty = () => {
  if (props.item.quantity > 1) {
    cartStore.updateQuantity(props.item.product.id, props.item.quantity - 1);
  }
};
</script>
