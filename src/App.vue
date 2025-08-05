<script setup>
import MainNavbar from './components/MainNavbar.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const showNavbar = computed(() => route.path !== '/student-dashboard')
</script>

<template>
  <MainNavbar v-if="showNavbar" />
  <div class="app_main">
    <router-view :key="$route.fullPath" />
  </div>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  app_main{
    margin: auto;
    width: 100%;
    max-width: 1366px;
  }
}
</style>
