<template>
  <main class="hospital-home">
    <button
      class="search-box"
      type="button"
      @click="openSearch()"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      ><circle
        cx="10.5"
        cy="10.5"
        r="8"
      /><path d="m16.5 16.5 5 5" /></svg>
      <span>{{ t('home.hospitalSearch') }}</span>
    </button>
    <div class="navigation-cards">
      <button
        class="indoor"
        type="button"
        @click="openMap()"
      >
        <span><strong>{{ t('home.indoor') }}</strong><small>{{ t('home.departments') }}</small></span><img
          src="./assets/indoor.png"
          alt=""
        >
      </button>
    </div>
    <section
      class="services"
      :aria-label="t('home.facilities')"
      :aria-busy="servicesLoading"
    >
      <div
        v-if="servicesLoading"
        class="state"
      >
        {{ t('home.loading') }}
      </div>
      <PageError v-else-if="servicesError">
        {{ t('home.facilitiesError') }}
        <button type="button" @click="loadServices">{{ t('home.retry') }}</button>
      </PageError>
      <ul
        v-else-if="services.length"
        class="service-grid"
        :class="{ 'service-grid--en': english }"
      >
        <li
          v-for="item in services"
          :key="item.ID"
        >
          <button
            type="button"
            @click="openService(item)"
          >
            <img
              :src="serviceIcon(item)"
              alt=""
            ><span>{{ categoryName(item) }}</span>
          </button>
        </li>
      </ul>
      <p v-else class="state">{{ t('home.empty') }}</p>
    </section>
    <section
      class="department-panel"
      :class="{ 'first-floor-selected': floor && floor.FLOOR_ID === floors[0]?.FLOOR_ID }"
      :aria-label="t('home.departments')"
      :aria-busy="filtersLoading || loading"
    >
      <div
        v-if="filtersLoading"
        class="state"
      >
        {{ t('home.loading') }}
      </div>
      <PageError v-else-if="filtersError">
        {{ t('home.loadError') }}
        <button type="button" @click="loadFilters">{{ t('home.retry') }}</button>
      </PageError>
      <template v-else>
        <div
          class="department-tabs"
          role="tablist"
          :aria-label="t('home.departments')"
        >
          <button
            v-for="item in categories"
            :key="item.ID"
            role="tab"
            :aria-selected="category?.ID === item.ID"
            :class="{ active: category?.ID === item.ID }"
            @click="selectCategory(item)"
          >
            {{ categoryName(item) }}
          </button>
        </div>
        <div class="department-body">
          <div
            class="floors"
            :aria-label="t('home.floors')"
          >
            <button
              v-for="(item, index) in floors"
              :key="item.FLOOR_ID"
              :class="{ active: floor?.FLOOR_ID === item.FLOOR_ID, previous: floors[index + 1]?.FLOOR_ID === floor?.FLOOR_ID, next: floors[index - 1]?.FLOOR_ID === floor?.FLOOR_ID }"
              :aria-pressed="floor?.FLOOR_ID === item.FLOOR_ID"
              @click="selectFloor(item)"
            >
              {{ item.FLOOR_NAME }}
            </button>
          </div>
          <div
            :key="`${category?.ID}-${floor?.FLOOR_ID}`"
            class="poi-list"
          >
            <div
              v-if="loading"
              class="state"
            >
              {{ t('home.loading') }}
            </div>
            <PageError v-else-if="error">
              {{ t('home.loadError') }}
              <button type="button" @click="retry">{{ t('home.retry') }}</button>
            </PageError>
            <template v-else-if="records.length">
              <button
                v-for="poi in records"
                :key="poi.POI_ID || poi.REGION_ID"
                class="poi"
                @click="openMap({ poiId: poi.POI_ID || poi.REGION_ID, type: '1' })"
              >
                {{ poiName(poi) }}
              </button><button
                v-if="hasMore"
                class="more"
                @click="loadMore"
              >
                {{ t('home.more') }}
              </button>
            </template>
            <p v-else class="state">{{ t('home.empty') }}</p>
          </div>
        </div>
      </template>
    </section>
  </main>
</template>

<script setup>
import PageError from "@/components/page-error/Index.vue";
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { getHotSelected } from '@/api';
import { useAppStore } from '@/pinia';
import i18n from '@/i18n';
import { useHospitalDepartments } from './useHospitalDepartments';

const router = useRouter();
const app = useAppStore();
const t = i18n.global.t;
const english = computed(() => i18n.global.locale === 'en');
const categoryName = item => english.value ? item.CATEGORY_EN || item.CATEGORY_NAME : item.CATEGORY_NAME;
// Historical image URLs use the retired asset host; the same files live on brtmap.com.
const serviceIcon = item => item.IMAGE_URL?.replace(/^https?:\/\/p\.brtbeacon\.net\//, 'https://brtmap.com/');
const poiName = item => english.value ? item.NAME_EN || item.REGION_EN || item.NAME || item.REGION_NAME : item.NAME || item.REGION_NAME;
const { categories, floors, category, floor, records, filtersLoading, filtersError, loading, error, hasMore, loadFilters, selectCategory, selectFloor, retry, loadMore } = useHospitalDepartments();
const services = ref([]), servicesLoading = ref(true), servicesError = ref(false);
const openMap = (query = {}) => router.push({ path: '/map', query: { ...query, pageSource: 'home', t: Date.now() } });
const openSearch = (query = {}) => openMap({ searchVisible: '1', ...query });
const openService = item => openSearch({ searchText: categoryName(item).trim(), categoryId: item.ID, uniqueKey: 'home1', searchType: '3' });
async function loadServices() {
  servicesLoading.value = true;
  servicesError.value = false;
  try {
    if (!app.projectId || !app.project?.building?.id) throw new Error('Missing project');
    const response = await getHotSelected(app.projectId, app.project.building.id, 'home1');
    if (response?.code !== 0 || !Array.isArray(response.result?.RECOMMENDS)) throw new Error('Invalid services');
    services.value = response.result.RECOMMENDS;
  } catch { servicesError.value = true; }
  finally { servicesLoading.value = false; }
}
onMounted(loadServices);
</script>

<style scoped lang="less">
.hospital-home {
  display: flex; flex-direction: column; height: 100%; min-height: 0; overflow: hidden; padding: 12px; color: #111;
  background: linear-gradient(#ccdff1 0, #c1e0eb 180px, #f7f7f7 440px);
  button { font-family: inherit; cursor: pointer; border: 0; }
}
.search-box {
  display: flex; flex-shrink: 0; align-items: center; gap: 8px; width: 100%; height: 40px; padding: 0 12px;
  border-radius: 22px; background: white; color: #999; text-align: left; font-size: 14px;
  svg { width: 17px; height: 17px; stroke: #888; stroke-width: 1.2; flex-shrink: 0; }
}
.navigation-cards {
  display: grid; flex-shrink: 0; grid-template-columns: minmax(0, 1fr); gap: 7px; margin-top: 12px;
  button { height: 105px; border-radius: 5px; padding: 0 16px; display: flex; align-items: center; justify-content: space-between; color: white; text-align: left; }
  .indoor { background: linear-gradient(#5a99ff, #80b1fa); }
  span { display: flex; flex-direction: column; min-width: 0; }
  strong { font-size: 24px; font-weight: 600; white-space: nowrap; }
  small { font-size: 16px; margin-top: 3px; }
  img { width: 50px; height: 50px; object-fit: contain; flex-shrink: 0; }
}
.services { min-height: 193px; flex-shrink: 0; }
.service-grid {
  display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); padding: 0 0 10px;
  button { width: 100%; height: 90px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: transparent; gap: 14px; color: #222; font-size: 14px; }
  img { height: 28px; width: 28px; object-fit: contain; }
  span { max-width: 100%; white-space: nowrap; }

  &--en {
    button { min-height: 90px; height: auto; justify-content: flex-start; padding: 12px 2px 4px; gap: 8px; }
    span { white-space: normal; overflow-wrap: anywhere; font-size: 13px; line-height: 16px; text-align: center; }
  }
}
.department-panel { display: flex; flex-direction: column; flex: 1; min-height: 0; background: #f7f7f7; border-radius: 5px; overflow: hidden; margin-top: 12px; }
.department-tabs {
  display: flex; flex-shrink: 0; overflow-x: auto; overflow-y: hidden; padding: 12px 12px 0; gap: 30px; min-height: 51px; overscroll-behavior-x: contain; background: white; border-bottom-left-radius: 10px;
  button { position: relative; padding: 0 0 19px; background: transparent; color: #111; font-size: 14px; white-space: nowrap; flex-shrink: 0; }
  .active { color: #2695ff; &::after { content: ''; position: absolute; bottom: 8px; left: 0; width: 100%; height: 4px; border-radius: 20px; background: #2695ff; } }
}
.department-body { display: flex; flex: 1; min-height: 0; overflow: hidden; }
.first-floor-selected {
  .department-tabs { border-bottom-left-radius: 0; }
  .floors .active:first-child { border-top-left-radius: 0; }
}
.floors {
  width: 100px; flex-shrink: 0; min-height: 0; overflow-y: auto; overscroll-behavior-y: contain; background: #f7f7f7;
  button { position: relative; display: block; width: 100%; height: 56px; padding: 0 20px; text-align: left; color: #666; background: #f7f7f7; font-size: 14px; }
  .active { color: #111; background: white; border-radius: 10px 0 0 10px; &::before { content: ''; position: absolute; left: 0; top: 22px; height: 16px; width: 3px; border-radius: 3px; background: #2695ff; } }
  .previous { border-bottom-right-radius: 10px; }
  .next { border-top-right-radius: 10px; }
}
.poi-list { flex: 1; min-width: 0; min-height: 0; overflow-y: auto; overscroll-behavior-y: contain; padding: 12px; background: white; }
.poi { display: block; width: 100%; height: 45px; padding: 0 12px; border-bottom: 1px solid #f7f7f7 !important; color: #111; background: white; font-size: 14px; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.state { min-height: 110px; display: flex; align-items: center; justify-content: center; color: #999; font-size: 14px; text-align: center; }
.retry, .more { width: 100%; background: transparent; font-size: 14px; color: #888; }
.more { padding: 12px; }
</style>
