<template>
  <div class="main-navbar">
    <div class="nav-left">
      <img src="../assets/logo.png" class="logo" alt="logo"/>
      <div class="title-container">
        <span class="main-title">
          <span class="char1">晴</span><span class="char2">天</span><span class="char3">网</span>
        </span>
        <span class="subtitle">关注校园生活与健康</span>
      </div>
    </div>
    <ul class="nav-menu">
      <li class="nav-item" :class="{active: currentPath.startsWith('/home')}" @click="goNav('/home')">首页</li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/booking-dashboard')}"
          @click="goNav('/booking-dashboard')">专家咨询
      </li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/assessment-management')}"
          @click="goNav('/assessment-management')">全息测评大厅
      </li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/medical-center')}" @click="goNav('/medical-center')">
        心灵状态感知
      </li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/knowledge-base')}"
          @click="goNav('/knowledge-base')">知识库
      </li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/student-dashboard')}"
          @click="goNav('/student-dashboard')">学生端
      </li>
    </ul>
    <div class="nav-user">
      <img src="/pic/student02.png" class="user-avatar" alt="User Avatar"/>
    </div>
  </div>
</template>

<script setup>
import {useRouter, useRoute} from 'vue-router'
import {computed, ref} from 'vue'

const router = useRouter()
const route = useRoute()
const currentPath = computed(() => route.path.toLowerCase())

// 导航函数
const goNav = (path) => {
  if (path === '/student-dashboard') {
    window.open(router.resolve(path).href, '_blank');
  } else if (route.path !== path) {
    router.push(path);
  }
}
</script>

<style scoped>
.main-navbar {
  width: 100%;
  height: 100px;
  background: #f5f9f4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  padding: 0 48px;
  margin-bottom: 6px;
}

.nav-left {
  display: flex;
  align-items: center;
}

.logo {
  width: 48px;
  height: 48px;
  margin-right: 16px;
}

.title-container {
  display: flex;
  flex-direction: column;
}

.main-title {
  font-size: 24px;
  font-weight: bold;
}

.main-title .char1 {
  color: #f27171;
}

.main-title .char2 {
  color: #7bd4f7;
}

.main-title .char3 {
  color: #ffd700;
}

.subtitle {
  font-size: 16px;
  color: #53af4d;
}

.nav-menu {
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 12px;
}

.nav-item {
  font-size: 16px;
  color: #666;
  cursor: pointer;
  padding: 8px 18px;
  border-radius: 6px;
  transition: background 0.2s, color 0.2s;
  position: relative;
}

.nav-item.active, .nav-item:hover {
  background: #e1f3e6;
  color: #53af4d;
  font-weight: bold;
}

.nav-user {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 42px;
  height: 42px;
  background: #1677ff;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  object-fit: cover; /* 保证图片不变形 */
}

@media (max-width: 900px) {
  .main-navbar {
    flex-direction: column;
    height: auto;
    padding: 0 8px;
  }

  .nav-menu {
    gap: 12px;
  }
}
</style> 