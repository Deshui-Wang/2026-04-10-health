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

const routes = [
  { path: '/', redirect: '/data-center/behavior' },
  { path: '/Home', component: Home },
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
  { path: '/ai', component: IntelligentService }
]
const router = createRouter({
  history: createWebHistory(),
  routes
})

createApp(App).use(router).mount('#app')
