<template>
  <div class="main-navbar">
    <div class="nav-left">
      <img src="../assets/logo.ico" class="logo" alt="logo" />
      <span class="system-title">校园生活与健康</span>
    </div>
    <ul class="nav-menu">
      <li class="nav-item" :class="{active: currentPath.startsWith('/home')}" @click="goNav('/home')">首页</li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/booking-dashboard')}" @click="goNav('/booking-dashboard')">预约看板</li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/assessment-management')}" @click="goNav('/assessment-management')">心理评估</li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/medical-center')}" @click="goNav('/medical-center')">健康体检</li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/data-center')}" @click="goNav('/data-center/behavior')">数据中心</li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/knowledge-base')}" @click="goNav('/knowledge-base')">知识库</li>
      <li class="nav-item" :class="{active: currentPath.startsWith('/health-manager')}" @click="goNav('/health-manager')">健康管家</li>
    </ul>
    <div class="nav-user">
      <img src="/pic/student02.png" class="user-avatar" alt="User Avatar" />
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { computed, ref } from 'vue'

const router = useRouter()
const route = useRoute()
const currentPath = computed(() => route.path.toLowerCase())

// 下拉菜单状态
const showDropdown = ref(false)
let hideTimer = null

// 导航函数
const goNav = (path) => {
  if (route.path !== path) router.push(path)
}

// 下拉菜单控制函数
const startHideTimer = () => {
  hideTimer = setTimeout(() => {
    showDropdown.value = false
  }, 300) // 300ms延迟，给用户足够时间移动到子菜单
}

const clearHideTimer = () => {
  if (hideTimer) {
    clearTimeout(hideTimer)
    hideTimer = null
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
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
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
.system-title {
  font-size: 24px;
  font-weight: bold;
  color: #7bc476;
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
.dropdown {
  position: relative;
}
.dropdown-content {
  position: absolute;
  background-color: #fff;
  min-width: 180px;
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
  border-radius: 6px;
  padding: 8px 0;
  z-index: 101;
  top: 100%;
  left: 0;
  margin-top: 8px;
}
.dropdown-content::before {
  content: '';
  position: absolute;
  top: -20px;
  left: 0;
  right: 0;
  height: 20px;
  background: transparent;
}
.dropdown-item {
  color: #333;
  padding: 10px 16px;
  text-decoration: none;
  display: block;
  font-size: 16px;
  transition: all 0.2s;
}
.dropdown-item:hover {
  background-color: #e1f3e6;
  color: #53af4d;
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
.user-name {
  font-size: 16px;
  color: #333;
}
@media (max-width: 900px) {
  .main-navbar { flex-direction: column; height: auto; padding: 0 8px; }
  .nav-menu { gap: 12px; }
}
</style> 