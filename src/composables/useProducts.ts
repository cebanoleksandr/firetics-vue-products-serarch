import { ref, computed } from 'vue';
import type { IProduct } from '../utils/interfaces';

export const useProducts = () => {
  const products = ref<IProduct[]>([]);
  const loading = ref<boolean>(false);
  const searchQuery = ref<string>('');

  const fetchProducts = async () => {
    loading.value = true;
    try {
      const response = await fetch('https://dummyjson.com/products?limit=100');
      const data = await response.json();
      const initialProducts: IProduct[] = data.products;

      products.value = new Array(10000).fill(null).map((_, index) => ({
        ...initialProducts[index % 100],
        id: index + 1
      } as IProduct));
    } catch (e) {
      console.error('Error fetching products:', e);
    } finally {
      loading.value = false;
    }
  };

  const filteredProducts = computed(() => {
    if (!searchQuery.value) return products.value;
    
    const query = searchQuery.value.toLowerCase();
    return products.value.filter(product => 
      product.title.toLowerCase().includes(query) ||
      product.brand?.toLowerCase().includes(query)
    );
  });

  return {
    products,
    filteredProducts,
    loading,
    searchQuery,
    fetchProducts
  };
}
