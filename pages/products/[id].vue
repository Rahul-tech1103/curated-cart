<template>
  <div>
    <div v-if="error">...</div>
    <div v-else-if="pending">...</div>

    <div v-else-if="product" class="bg-white p-8 rounded-lg shadow-lg">
      <div class="mb-8">
        <NuxtLink
          to="/"
          class="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg inline-flex items-center transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
              clip-rule="evenodd"
            />
          </svg>
          All Products
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <img
            :src="product.thumbnail"
            :alt="product.title"
            class="w-full h-auto object-contain rounded-lg max-h-[550px]"
          />
        </div>

        <div class="flex flex-col">
          <span class="text-sm font-medium text-gray-500 uppercase">{{
            product.brand
          }}</span>
          <h1 class="text-4xl lg:text-5xl font-extrabold my-2 text-gray-900">
            {{ product.title }}
          </h1>
          <p class="text-gray-600 my-4 text-base leading-relaxed">
            {{ product.description }}
          </p>

          <div class="my-4">
            <span class="text-4xl font-bold text-teal-600"
              >${{ product.price }}</span
            >
            <span class="text-lg text-gray-400 line-through ml-3"
              >${{
                (
                  product.price /
                  (1 - product.discountPercentage / 100)
                ).toFixed(2)
              }}</span
            >
          </div>

          <div class="mt-auto pt-6">
            <button
              @click="handleAddToCart"
              class="w-full bg-teal-500 text-white py-4 rounded-lg text-lg font-bold hover:bg-teal-600 transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from "~/stores/cartStore";

const route = useRoute();
const id = route.params.id;
const cartStore = useCartStore();

const {
  data: product,
  pending,
  error,
} = await useAsyncData(`product-${id}`, () => $fetch(`/api/products/${id}`));

const handleAddToCart = () => {
  cartStore.addToCart(product.value);
  alert(`'${product.value.title}' has been added to your cart.`);
};

if (!product.value && !pending.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Product not found",
    fatal: true,
  });
}

useHead({
  title: () => product.value?.title || "Product Details",
});
</script>
