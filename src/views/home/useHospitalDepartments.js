import { computed, onScopeDispose, ref, watch } from 'vue';
import { getHotSelected, searchHotPois } from '@/api';
import { useAppStore } from '@/pinia';

const uniqueKey = 'home2';
const pageSize = 200;

export function useHospitalDepartments() {
  const app = useAppStore();
  const categories = ref([]), floors = ref([]), category = ref(null), floor = ref(null);
  const records = ref([]);
  const filtersLoading = ref(true), filtersError = ref(false), loading = ref(false), error = ref(false), hasMore = ref(false);
  let version = 0, filterVersion = 0, page = 0;
  const context = computed(() => [app.projectId, app.project?.building?.id]);

  async function load(reset = true, chooseFirstFloor = false) {
    const token = ++version;
    if (reset) { records.value = []; page = 0; hasMore.value = false; }
    loading.value = true;
    error.value = false;
    try {
      const [projectId, buildingId] = context.value;
      if (!projectId || !buildingId) throw new Error('Missing project');
      if (!category.value) return;
      const response = await searchHotPois(projectId, buildingId, {
        categoryId: category.value.ID, uniqueKey, floor: chooseFirstFloor ? '' : floor.value?.FLOOR_NAME || '', pageNo: page + 1, pageSize,
      });
      if (token !== version) return;
      if (response?.code !== 0 || !Array.isArray(response.result?.CONTENT)) throw new Error('Invalid departments');
      const result = response.result;
      if (chooseFirstFloor && result.CONTENT.length) {
        floor.value = floors.value.find(item => Number(item.FLOOR_NUMBER) === Number(result.CONTENT[0].FLOOR_NUMBER)) || null;
        if (floor.value) { await load(true); return; }
      }
      records.value = reset ? result.CONTENT : records.value.concat(result.CONTENT);
      page++;
      hasMore.value = result.PAGE_TOTAL != null ? page < Number(result.PAGE_TOTAL) : result.CONTENT.length === pageSize;
    } catch { if (token === version) error.value = true; }
    finally { if (token === version) loading.value = false; }
  }
  async function loadFilters() {
    const token = ++filterVersion;
    ++version;
    loading.value = false;
    filtersLoading.value = true;
    filtersError.value = false;
    categories.value = []; floors.value = []; records.value = [];
    category.value = null; floor.value = null;
    try {
      const [projectId, buildingId] = context.value;
      if (!projectId || !buildingId) throw new Error('Missing project');
      const response = await getHotSelected(projectId, buildingId, uniqueKey);
      if (token !== filterVersion) return;
      if (response?.code !== 0 || !response.result) throw new Error('Invalid categories');
      categories.value = response.result.RECOMMENDS || [];
      floors.value = [...(response.result.FLOORS || [])].sort((a, b) => Number(b.FLOOR_NUMBER) - Number(a.FLOOR_NUMBER));
      category.value = categories.value[0] || null;
      await load(true, true);
    } catch { if (token === filterVersion) filtersError.value = true; }
    finally { if (token === filterVersion) filtersLoading.value = false; }
  }
  function selectCategory(item) { category.value = item; floor.value = null; load(true, true); }
  function selectFloor(item) { floor.value = item; load(); }
  function loadMore() { if (!loading.value && hasMore.value) load(false); }
  function retry() { load(true, !floor.value); }
  watch(context, loadFilters, { immediate: true });
  onScopeDispose(() => { version++; filterVersion++; });
  return { categories, floors, category, floor, records, filtersLoading, filtersError, loading, error, hasMore, loadFilters, selectCategory, selectFloor, retry, loadMore };
}
