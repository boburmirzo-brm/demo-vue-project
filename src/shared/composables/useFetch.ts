import { ref, onMounted } from "vue";
import { api } from "../api";

export function useFetch<T>(
  endpoint: string,
  params: { limit: number; skip: number } = { limit: 10, skip: 0 }
) {
  const data = ref<null | T>(null);
  const loading = ref(true);
  const error = ref(null);

  const fetchData = () => {
    loading.value = true;
    api
      .get(endpoint, { params })
      .then((res) => {
        data.value = res.data;
      })
      .catch((err) => (error.value = err))
      .finally(() => (loading.value = false));
  };

  onMounted(() => {
    fetchData();
  });

  return { data, loading, error };
}
