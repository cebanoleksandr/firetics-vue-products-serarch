<script setup lang="ts">
import { onMounted } from 'vue';
import { useProducts } from './composables/useProducts';
import VirtualScroller from './components/VirtualScroller.vue';
import ProductCard from './components/ProductCard.vue';

const { fetchProducts, filteredProducts, searchQuery } = useProducts();

onMounted(() => {
  fetchProducts();
});
</script>

<template>
  <main class="h-screen flex flex-col max-w-200 my-0 mx-auto py-5">
    <div class="flex justify-center pt-10 pb-5">
      <input 
        v-model="searchQuery"
        type="text" 
        placeholder="Search items..."
        class="text-[1.2rem] text-[#374151] font-medium bg-[#f3f4f6] py-3 px-6 rounded-2xl w-full max-w-190 mr-3 flex items-center shadow-xl outline-green-500"
      />
    </div>

    <div class="h-0 pb-5 grow">
      <VirtualScroller 
        :items="filteredProducts" 
        :item-height="200"
        v-slot="{ item }"
      >
        <ProductCard :product="item" />
      </VirtualScroller>

      <div v-if="filteredProducts.length === 0" class="text-center text-white text-[1.5rem] mt-10">
        No products found
      </div>
    </div>
  </main>
</template>
