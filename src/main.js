import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './components/Home.vue'
import BookingDashboard from './components/BookingDashboard.vue'
import AssessmentManagement from './components/AssessmentManagement.vue'
import MedicalCenter from './components/MedicalCenter.vue'
import KnowledgeBase from './components/KnowledgeBase.vue'
import StudentDashboard from './components/StudentDashboard.vue'


const routes = [
  { path: '/', redirect: '/Home' },
  { path: '/home', component: Home }, // 修改了路径以保持一致

  // 添加新的路由
  { path: '/booking-dashboard', name: 'BookingDashboard', component: BookingDashboard },
  { path: '/assessment-management', name: 'AssessmentManagement', component: AssessmentManagement },
  { path: '/medical-center', name: 'MedicalCenter', component: MedicalCenter },
  { path: '/knowledge-base', name: 'KnowledgeBase', component: KnowledgeBase },
  { path: '/student-dashboard', name: 'StudentDashboard', component: StudentDashboard },

]
const router = createRouter({
  history: createWebHashHistory(),
  routes
})
import 'element-plus/dist/index.css'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'



createApp(App).use(ElementPlus, {
  locale: zhCn,
}).use(router).mount('#app')
