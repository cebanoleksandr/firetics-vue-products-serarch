<script setup lang="ts">
import type { IProduct } from '../utils/interfaces';

defineProps<{
  product: IProduct
}>();
</script>

<template>
  <div class="flex bg-white rounded-xl overflow-hidden h-45 shadow-sm mb-5">
    <div class="w-50 shrink-0">
      <img
        :src="product.thumbnail" 
        class="w-full h-full object-cover" 
        :alt="product.title" 
        loading="lazy" 
      />
    </div>
    
    <div class="p-4 flex flex-col justify-between min-w-0 grow">
      <h3 class="text-[1.1rem] font-bold mb-1 whitespace-nowrap overflow-hidden text-ellipsis">
        {{ product.title }}
      </h3>

      <p class="text-[0.85rem] text-[#666] mb-3 overflow-hidden">
        {{ product.description }}
      </p>
      
      <div class="flex items-center gap-3">
        <span class="text-red-500 font-semibold text-[0.9rem]">
          Discount {{ product.discountPercentage }}%
        </span>

        <span class="m-auto text-[#0f766e] font-semibold">
          {{ product.brand }}
        </span>
      </div>

      <div class="flex items-center gap-3">
        <span class="text-[#0d9488] font-bold text-[1.2rem]">
          ${{ product.price }}
        </span>

        <span class="text-[#f59e0b] font-semibold">
          ★ {{ product.rating }}
        </span>

        <span class="bg-gray-800 text-white py-1 px-3 rounded-full text-[0.75rem] ml-auto lowercase">
          {{ product.category }}
        </span>
      </div>
    </div>
  </div>
</template>
