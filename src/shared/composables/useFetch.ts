import { ref, onMounted, watch, isRef, type Ref } from "vue";
import { api } from "../api";

export function useFetch<T>(
  endpoint: string,
  params?: { limit: number; skip: number } | Ref<{ limit: number; skip: number }>
) {
  const data = ref<null | T>(null);
  const loading = ref(true);
  const error = ref(null);

  const fetchData = () => {
    loading.value = true;
    const finalParams = isRef(params) ? params.value : params;
    api
      .get(endpoint, { params: finalParams })
      .then((res) => {
        data.value = res.data;
      })
      .catch((err) => (error.value = err))
      .finally(() => (loading.value = false));
  };

  onMounted(fetchData);

  // agar `params` reactive bo‘lsa, o‘zgarishini kuzatamiz
  if (isRef(params)) {
    watch(params, () => {
      fetchData();
    }, { deep: true });
  }

  return { data, loading, error };
}
