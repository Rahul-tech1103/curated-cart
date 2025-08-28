<template>
  <div>
    <section class="text-center bg-white p-10 rounded-lg shadow-md mb-10">
      <h1 class="text-5xl font-extrabold text-gray-800 mb-2">
        Curated Collections
      </h1>
      <p class="text-lg text-gray-500">
        Discover products hand-picked for quality and style.
      </p>
    </section>

    <div
      v-if="error"
      class="text-center py-10 bg-red-100 text-red-700 rounded-lg"
    >
      <p class="text-xl">Failed to load products. Please try again later.</p>
    </div>
    <ProductList v-else :products="data?.products" :is-loading="pending" />
  </div>
</template>

<script setup>
const { data, pending, error } = await useAsyncData("products", () =>
  $fetch("/api/products")
);

useHead({
  title: "NuxtStyle - Curated Collections",
});
</script>
