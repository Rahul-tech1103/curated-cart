<template>
  <header class="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-40">
    <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
      <NuxtLink to="/" class="text-3xl font-bold text-teal-600">
        Curated Cart
      </NuxtLink>

      <NuxtLink to="/cart" class="relative group">
        <svg
          xmlns="http://www.w.org/2000/svg"
          class="h-7 w-7 text-gray-600 group-hover:text-teal-600 transition"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
        <span
          v-if="cartStore.cartItemCount > 0"
          class="absolute -top-2 -right-2 bg-teal-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold"
        >
          {{ cartStore.cartItemCount }}
        </span>
      </NuxtLink>
    </nav>
  </header>
</template>

<script setup>
import { useCartStore } from "~/stores/cartStore";
const cartStore = useCartStore();
</script>
