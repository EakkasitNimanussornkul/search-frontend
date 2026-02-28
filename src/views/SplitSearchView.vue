<template>
  <div class="split-search-container">
    <header class="search-header">
      <h1 class="logo" @click="$router.push('/')">Split Search</h1>
      <div class="search-bar-wrapper">
        <input 
          v-model="searchQuery" 
          @keyup.enter="performSearch" 
          type="text" 
          class="search-input"
        />
      </div>
    </header>

    <div class="results-layout">
      <div class="results-panel">
        <div class="panel-header">
          <p v-if="loading">Loading BM25 results...</p>
          <p class="meta-info" v-else-if="bm25Data">
            About {{ bm25Data.total_hit.toLocaleString() }} results ({{ bm25Data.elapse.toFixed(2) }} seconds)
          </p>
        </div>
        <div class="results-list" v-if="bm25Data">
          <SearchResult 
            v-for="(item, index) in bm25Data.results" 
            :key="`bm25-${index}`" 
            :result="item" 
          />
        </div>
      </div>

      <div class="results-panel">
        <div class="panel-header">
          <p v-if="loading">Loading TF-IDF results...</p>
          <p class="meta-info" v-else-if="tfidfData">
            About {{ tfidfData.total_hit.toLocaleString() }} results ({{ tfidfData.elapse.toFixed(2) }} seconds)
          </p>
        </div>
        <div class="results-list" v-if="tfidfData">
          <SearchResult 
            v-for="(item, index) in tfidfData.results" 
            :key="`tfidf-${index}`" 
            :result="item" 
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import SearchResult from '../components/SearchResult.vue';
import { fetchBM25, fetchTFIDF, type SearchResponse } from '../services/api';

const route = useRoute();
const router = useRouter();

const searchQuery = ref('');
const bm25Data = ref<SearchResponse | null>(null);
const tfidfData = ref<SearchResponse | null>(null);
const loading = ref(false);

const executeQueries = async (query: string) => {
  if (!query) return;
  loading.value = true;
  
  try {
    // Run both requests concurrently for speed
    const [bm25, tfidf] = await Promise.all([
      fetchBM25(query),
      fetchTFIDF(query)
    ]);
    bm25Data.value = bm25;
    tfidfData.value = tfidf;
  } catch (error) {
    console.error("Error fetching search results:", error);
  } finally {
    loading.value = false;
  }
};

const performSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/search', query: { q: searchQuery.value } });
  }
};

// Fetch data on initial load
onMounted(() => {
  searchQuery.value = (route.query.q as string) || '';
  executeQueries(searchQuery.value);
});

// Watch for URL changes (if user searches again from this page)
watch(() => route.query.q, (newQuery) => {
  if (newQuery) {
    searchQuery.value = newQuery as string;
    executeQueries(searchQuery.value);
  }
});
</script>

<style scoped>
.split-search-container {
  min-height: 100vh;
  background: linear-gradient(to right, #2db6e3, #6b7bd4); /* Matches your image */
  display: flex;
  flex-direction: column;
}

.search-header {
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.logo {
  color: white;
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 20px;
  cursor: pointer;
}

.search-bar-wrapper {
  display: flex;
  gap: 10px;
  width: 100%;
  max-width: 800px;
}

.search-input {
  flex-grow: 1;
  padding: 12px 20px;
  font-size: 16px;
  border: none;
  border-radius: 4px;
  outline: none;
}

.results-layout {
  display: flex;
  flex-grow: 1;
  padding: 0 20px 20px 20px;
  gap: 20px;
  overflow: hidden; /* To handle scrolling inside panels */
}

.results-panel {
  flex: 1;
  background: white;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.panel-header {
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
}

.meta-info {
  color: #70757a;
  font-size: 14px;
  margin: 0;
}

.results-list {
  padding: 20px;
  overflow-y: auto;
  flex-grow: 1;
}
</style>