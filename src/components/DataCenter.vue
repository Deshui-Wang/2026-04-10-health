<template>
  <div class="data-center-layout">
    <div class="secondary-navbar">
      <router-link 
        v-for="nav in dataCenterNavs" 
        :key="nav.path"
        :to="nav.path" 
        class="nav-link"
        active-class="active"
      >
        {{ nav.name }}
      </router-link>
    </div>
    <div class="data-content">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const dataCenterNavs = ref([
  { name: '校内行为', path: '/data-center/behavior' },
  { name: '学生学籍', path: '/data-center/student' },
  { name: '课程数据', path: '/data-center/course' },
  { name: '宿舍数据', path: '/data-center/facility' },
  { name: '食堂数据', path: '/data-center/food' },
  { name: '图书馆', path: '/data-center/book' },
  { name: '实验室', path: '/data-center/laboratory' },
  { name: '企业招聘', path: '/data-center/recruit' },
  { name: '实习数据', path: '/data-center/intern' }
]);
</script>

<style scoped>
.data-center-layout {
  padding-top: 2px; /* Adjust if your main navbar height is different */
}

.secondary-navbar {
  display: flex;
  align-items: center;
  background-color: #f7f8fa;
  padding: 12px 48px;
  overflow-x: auto;
  margin: auto;
  max-width: 1440px;
  width: 100vw;
}

.nav-link {
  padding: 8px 16px;
  margin-right: 16px;
  border-radius: 6px;
  text-decoration: none;
  color: #555;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  transition: background-color 0.3s, color 0.3s;
}

.nav-link:hover {
  background-color: #f0f5ff;
  color: #4b9cff;
}

.nav-link.active {
  background-color: #e6f0ff;
  color: #4b9cff;
  font-weight: 600;
}

.data-content {
  background-color: #f7f8fa;
  margin: auto;
  max-width: 1440px;
  width: 100vw;
}
</style>