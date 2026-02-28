<template>
  <div class="home-container">
    <div class="search-box">
      <h1 class="logo">Split Search</h1>
      <input 
        v-model="query" 
        @keyup.enter="search" 
        type="text" 
        class="main-search-input" 
        placeholder="Enter search query..."
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const query = ref('');
const router = useRouter();

const search = () => {
  if (query.value.trim()) {
    router.push({ path: '/search', query: { q: query.value } });
  }
};
</script>

<style scoped>
.home-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f2f2f2;
}
.search-box {
  text-align: center;
  width: 100%;
  max-width: 600px;
}
.logo {
  font-size: 4rem;
  margin-bottom: 30px;
  color: #333;
}
.main-search-input {
  width: 100%;
  padding: 15px 20px;
  font-size: 18px;
  border: 1px solid #dfe1e5;
  border-radius: 24px;
  margin-bottom: 30px;
  outline: none;
  box-shadow: 0 1px 6px rgba(32,33,36,.28);
}
.buttons button {
  background-color: #f8f9fa;
  border: 1px solid #f8f9fa;
  border-radius: 4px;
  color: #3c4043;
  font-size: 14px;
  margin: 11px 4px;
  padding: 0 16px;
  line-height: 27px;
  height: 36px;
  min-width: 54px;
  text-align: center;
  cursor: pointer;
}
.buttons button:hover {
  box-shadow: 0 1px 1px rgba(0,0,0,.1);
  border: 1px solid #dadce0;
}
</style>