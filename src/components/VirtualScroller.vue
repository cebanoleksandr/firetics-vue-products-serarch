<script setup lang="ts" generic="T">
import { ref, computed, onMounted, onUnmounted } from 'vue';

const props = defineProps<{
  items: T[];
  itemHeight: number;
}>();

const containerRef = ref<HTMLElement | null>(null);
const scrollTop = ref(0);
const containerHeight = ref(0);
const buffer = 5;

const handleScroll = (e: Event) => {
  const target = e.target as HTMLElement;
  scrollTop.value = target.scrollTop;
};

const updateContainerHeight = () => {
  if (containerRef.value) {
    containerHeight.value = containerRef.value.clientHeight;
  }
};

onMounted(() => {
  updateContainerHeight();
  window.addEventListener('resize', updateContainerHeight);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateContainerHeight);
});

const totalContentHeight = computed(() => props.items.length * props.itemHeight);

const startIndex = computed(() => {
  return Math.max(0, Math.floor(scrollTop.value / props.itemHeight) - buffer);
});

const endIndex = computed(() => {
  const visibleCount = Math.ceil(containerHeight.value / props.itemHeight);
  return Math.min(
    props.items.length,
    startIndex.value + visibleCount + 2 * buffer
  );
});

const visibleItems = computed(() => {
  return props.items.slice(startIndex.value, endIndex.value).map((item, index) => ({
    item,
    actualIndex: startIndex.value + index, 
  }));
});

const offsetY = computed(() => startIndex.value * props.itemHeight);

</script>

<template>
  <div 
    ref="containerRef" 
    class="h-full overflow-y-auto relative scroll-smooth scrollbar-md px-4 bg-[#2dd4bf] rounded-xl" 
    @scroll="handleScroll"
  >
    <div 
      class="relative overflow-hidden"
      :style="{ height: `${totalContentHeight}px` }"
    >
      <div 
        class="absolute top-0 left-0 right-0"
        :style="{ transform: `translateY(${offsetY}px)` }"
      >
        <div 
          v-for="wrapper in visibleItems" 
          :key="wrapper.actualIndex"
          class="item-wrapper"
          :style="{ height: `${itemHeight}px` }"
        >
          <slot :item="wrapper.item" :index="wrapper.actualIndex"></slot>
        </div>
      </div>
    </div>
  </div>
</template>
