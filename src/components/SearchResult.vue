<template>
  <div class="search-result">
    <a :href="result.url" target="_blank" class="result-title">{{ result.title }}</a>
    <div class="result-url">{{ result.url }}</div>
    <div class="result-snippet" v-html="result.text"></div>
  </div>
</template>

<script setup lang="ts">
import type { SearchResultItem } from '../services/api';

defineProps<{
  result: SearchResultItem;
}>();
</script>

<style scoped>
.search-result {
  margin-bottom: 24px;
  font-family: Arial, sans-serif;
}
.result-title {
  font-size: 18px;
  color: #1a0dab;
  text-decoration: none;
  display: block;
  margin-bottom: 2px;
}
.result-title:hover {
  text-decoration: underline;
}
.result-url {
  font-size: 14px;
  color: #006621;
  margin-bottom: 4px;
}
.result-snippet {
  font-size: 14px;
  color: #4d5156;
  line-height: 1.4;
  /* Magic CSS for limiting to 2 lines */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>