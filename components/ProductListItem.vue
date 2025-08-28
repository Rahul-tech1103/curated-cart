<template>
  <div
    class="bg-white rounded-lg shadow-md p-4 flex items-center gap-6 transition-all hover:shadow-lg hover:scale-[1.01]"
  >
    <div class="flex-1">
      <p class="text-xs text-gray-500 uppercase">{{ product.category }}</p>
      <NuxtLink :to="`/products/${product.id}`">
        <h3 class="text-lg font-bold text-gray-800 hover:text-teal-600">
          {{ product.title }}
        </h3>
      </NuxtLink>
      <p
        class="text-sm font-semibold"
        :class="product.stock > 10 ? 'text-green-600' : 'text-orange-500'"
      >
        {{ product.stock > 0 ? `${product.stock} in stock` : "Out of Stock" }}
      </p>
    </div>

    <div class="text-right">
      <p class="text-2xl font-extrabold text-gray-900">${{ product.price }}</p>
      <button
        @click="handleAddToCart"
        class="mt-2 w-36 text-center px-4 py-2 text-sm font-semibold rounded-md transition bg-teal-500 hover:bg-teal-600 text-white"
      >
        Add to Cart
      </button>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from "~/stores/cartStore";

const props = defineProps({
  product: { type: Object, required: true },
});

const cartStore = useCartStore();

const handleAddToCart = () => {
  cartStore.addToCart(props.product);

  alert(`'${props.product.title}' has been added to your cart.`);
};
</script>
