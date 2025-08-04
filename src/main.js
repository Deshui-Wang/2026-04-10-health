import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import Home from './components/Home.vue'
import IntelligentService from './components/IntelligentService.vue'
import Life from './components/Life.vue'
import AcademicMonitor from './components/AcademicMonitor.vue'
import StudentAcademicDetail from './components/StudentAcademicDetail.vue'

// 导入数据中心子页面
import DataCenter from './components/DataCenter.vue'
import InternalBehaviorData from './components/datacenter/InternalBehaviorData.vue'
import StudentData from './components/datacenter/StudentData.vue'
import CourseData from './components/datacenter/CourseData.vue'
import FacilityData from './components/datacenter/FacilityData.vue'
import FoodData from './components/datacenter/FoodData.vue'
import BookData from './components/datacenter/BookData.vue'
import LaboratoryData from './components/datacenter/LaboratoryData.vue'
import RecruitData from './components/datacenter/RecruitData.vue'
import InternData from './components/datacenter/InternData.vue'
import StudentBehaviorData from './components/datacenter/StudentBehaviorData.vue'

// 导入新的页面组件
import BookingDashboard from './components/BookingDashboard.vue'
import AssessmentManagement from './components/AssessmentManagement.vue'
import MedicalCenter from './components/MedicalCenter.vue'
// import DataCenter from './components/DataCenter.vue' // 已存在
import KnowledgeBase from './components/KnowledgeBase.vue'
import HealthManager from './components/HealthManager.vue'
import Leaderboard from './components/Leaderboard.vue'


const routes = [
  { path: '/', redirect: '/data-center/behavior' },
  { path: '/home', component: Home }, // 修改了路径以保持一致
  {
    path: '/data-center',
    component: DataCenter,
    children: [
      { path: 'behavior', component: InternalBehaviorData },
      { path: 'student', component: StudentData },
      { path: 'course', component: CourseData },
      { path: 'facility', component: FacilityData },
      { path: 'food', component: FoodData },
      { path: 'book', component: BookData },
      { path: 'laboratory', component: LaboratoryData },
      { path: 'recruit', component: RecruitData },
      { path: 'intern', component: InternData },
    ]
  },
  { path: '/academic-monitor', component: AcademicMonitor },
  { path: '/student-academic/:id', component: StudentAcademicDetail },
  { path: '/student-behavior', component: StudentBehaviorData },
  { path: '/life', component: Life },
  { path: '/ai', component: IntelligentService },

  // 添加新的路由
  { path: '/booking-dashboard', name: 'BookingDashboard', component: BookingDashboard },
  { path: '/assessment-management', name: 'AssessmentManagement', component: AssessmentManagement },
  { path: '/medical-center', name: 'MedicalCenter', component: MedicalCenter },
  // DataCenter 路由已存在，此处不再重复添加
  { path: '/knowledge-base', name: 'KnowledgeBase', component: KnowledgeBase },
  { path: '/health-manager', name: 'HealthManager', component: HealthManager },
  { path: '/leaderboard', name: 'Leaderboard', component: Leaderboard },
]
const router = createRouter({
  history: createWebHistory(),
  routes
})
import 'element-plus/dist/index.css'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'



createApp(App).use(ElementPlus, {
  locale: zhCn,
}).use(router).mount('#app')
