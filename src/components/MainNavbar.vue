<template>
  <div class="main-navbar">
    <div class="nav-left">
      <img src="../assets/logo.ico" class="logo" alt="logo" />
      <span class="system-title">高校人才成长引擎</span>
    </div>
    <ul class="nav-menu">
      <li class="nav-item" :class="{active: currentPath === '/Home'}" @click="goNav('/Home')">首页</li>      
      <li class="nav-item" :class="{active: currentPath === '/data-center'}" @click="goNav('/data-center/behavior')">数据中心</li>      
      <li class="nav-item" :class="{active: currentPath === '/academic-monitor'}" @click="goNav('/academic-monitor')">学业检测中心</li>
      <li class="nav-item" :class="{active: currentPath === '/ai'}" @click="goNav('/ai')">智能服务与干预中心</li>
    </ul>
    <div class="nav-user">
      <span class="user-avatar">管</span>
      <span class="user-name">管理员</span>
    </div>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { computed, ref } from 'vue'

const router = useRouter()
const route = useRoute()
const currentPath = computed(() => route.path)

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
  height: 72px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  padding: 0 48px;
  margin-bottom: 16px;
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
  font-size: 26px;
  font-weight: bold;
  color: #2c3e50;
}
.nav-menu {
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 36px;
}
.nav-item {
  font-size: 18px;
  color: #333;
  cursor: pointer;
  padding: 8px 18px;
  border-radius: 6px;
  transition: background 0.2s, color 0.2s;
  position: relative;
}
.nav-item.active, .nav-item:hover {
  background: #f0f5ff;
  color: #1677ff;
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
  background-color: #f0f5ff;
  color: #1677ff;
}
.nav-user {
  display: flex;
  align-items: center;
  gap: 10px;
}
.user-avatar {
  width: 36px;
  height: 36px;
  background: #1677ff;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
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