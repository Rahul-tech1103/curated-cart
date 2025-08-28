<template>
  <div>
    <h1 class="text-4xl font-extrabold text-gray-800 mb-8">
      Your Shopping Cart
    </h1>

    <div
      v-if="cartStore.cartItemCount === 0"
      class="text-center py-16 bg-white rounded-lg shadow-md"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="mx-auto h-16 w-16 text-gray-300"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="1"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      <p class="text-2xl mt-4 text-gray-500">Your cart is empty.</p>
      <NuxtLink
        to="/"
        class="mt-6 inline-block bg-teal-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-teal-600 transition"
      >
        Continue Shopping
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
      <div class="lg:col-span-2 space-y-4">
        <CartEntry
          v-for="item in cartStore.items"
          :key="item.product.id"
          :item="item"
        />
      </div>

      <div class="lg:col-span-1 mt-8 lg:mt-0">
        <div class="bg-white rounded-lg shadow-md p-6 sticky top-24">
          <h2 class="text-2xl font-bold border-b pb-4 mb-4">Order Summary</h2>
          <div class="space-y-3 text-gray-700">
            <div class="flex justify-between">
              <span>Subtotal</span>
              <span>${{ cartStore.cartTotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Taxes</span>
              <span class="font-semibold">Calculated at checkout</span>
            </div>
            <div class="flex justify-between">
              <span>Shipping</span>
              <span class="text-green-600 font-semibold">FREE</span>
            </div>
            <div
              class="flex justify-between text-xl font-bold text-gray-900 border-t pt-4 mt-4"
            >
              <span>Total</span>
              <span>${{ cartStore.cartTotal.toFixed(2) }}</span>
            </div>
          </div>
          <button
            disabled
            class="mt-6 w-full bg-teal-500 text-white py-3 rounded-lg text-lg font-bold transition disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Proceed to Checkout
          </button>

          <button
            @click="cartStore.clearCart()"
            class="mt-2 w-full text-sm text-red-500 hover:text-red-700 hover:underline"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from "~/stores/cartStore";
const cartStore = useCartStore();
</script>
