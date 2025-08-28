<template>
  <div class="space-y-4">
    <template v-if="isLoading">
      <div
        v-for="n in 5"
        :key="n"
        class="bg-white rounded-lg shadow p-4 flex gap-4 animate-pulse"
      >
        <div class="w-24 h-24 bg-gray-200 rounded-md"></div>
        <div class="flex-1 space-y-3 py-1">
          <div class="h-4 bg-gray-200 rounded w-3/4"></div>
          <div class="h-3 bg-gray-200 rounded w-1/2"></div>
          <div class="h-6 bg-gray-200 rounded w-1/4"></div>
        </div>
      </div>
    </template>
    <template v-else-if="products?.length">
      <ProductListItem
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </template>
    <p v-else class="text-center text-gray-500 py-10">No products found.</p>
  </div>
</template>

<script setup>
defineProps({
  products: Array,
  isLoading: Boolean,
});
</script>
