<template>
  <div class="data-page">
    <div class="page-header">
      <h1>数据中心 - 食堂数据</h1>
      <p>通过AI智能技术赋能，实现全链路精细化运营与个性化营养方案供给，驱动学生健康生活方式的养成与综合发展需求的精准满足，成为智能化支撑学生校园健康饮食生活的核心力量。</p>
    </div>
    
    <!-- 统计卡片区域 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon canteen-box">
          <!-- 食堂总数图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">6</div>
          <div class="stat-label">食堂总数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon window-box">
          <!-- 配餐窗口图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4 6h2v4h-2z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">72</div>
          <div class="stat-label">配餐窗口</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon ethnic-box">
          <!-- 民族餐厅图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12 2C8.43 2 5.23 3.54 3.01 6L12 22l8.99-16C18.78 3.55 15.57 2 12 2zM7 7c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm5 8c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">3</div>
          <div class="stat-label">民族餐厅</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon price-box">
          <!-- 平均价位图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">¥15.5</div>
          <div class="stat-label">平均价位</div>
        </div>
      </div>
    </div>
    
    <div class="data-content">
      <table class="data-table">
        <thead>
          <tr>
            <th>食堂名称</th>
            <th>口味特色</th>
            <th>窗口数</th>
            <th>座位数</th>
            <th>平均价格</th>
            <th>人气趋势</th>
            <th>菜单</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in filteredFoodData" :key="index">
            <td>{{ row[0] }}</td>
            <td>{{ row[1] }}</td>
            <td>{{ row[2] }}</td>
            <td>{{ row[3] }}</td>
            <td>{{ row[4] }}</td>
            <td>
              <span v-if="row[5].trend === 'up'" class="trend-up">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 14l5-5 5 5z"/></svg>
                <span>{{ row[5].value }}%</span>
              </span>
              <span v-else class="trend-down">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
                <span>{{ row[5].value }}%</span>
              </span>
            </td>
            <td>
              <a href="#" @click.prevent="showWeeklyMenu(row)">查看菜单</a>
            </td>
          </tr>
        </tbody>
      </table>
      
      <!-- 菜单弹窗 -->
      <div class="modal-overlay" v-if="showModal" @click="closeModal">
        <div class="modal-content" @click.stop>
          <div class="modal-header">
            <h3>{{ selectedCanteen ? `${selectedCanteen[0]} 一周菜单` : '一周菜单' }}</h3>
            <button class="close-btn" @click="closeModal">×</button>
          </div>
          <div class="modal-body">
            <div class="menu-tabs">
              <div 
                v-for="(day, idx) in ['周一', '周二', '周三', '周四', '周五', '周六', '周日']" 
                :key="idx"
                :class="['menu-tab', { active: activeDay === idx }]"
                @click="activeDay = idx"
              >
                {{ day }}
              </div>
            </div>
            <div class="menu-content">
              <div class="menu-meal-time">
                <h4>早餐</h4>
                <div class="menu-items">
                  <div v-for="(item, idx) in weeklyMenu.breakfast[activeDay]" :key="idx" class="menu-item">
                    <span class="menu-item-name">{{ item.name }}</span>
                    <span class="menu-item-price">¥{{ item.price }}</span>
                  </div>
                </div>
              </div>
              <div class="menu-meal-time">
                <h4>午餐</h4>
                <div class="menu-items">
                  <div v-for="(item, idx) in weeklyMenu.lunch[activeDay]" :key="idx" class="menu-item">
                    <span class="menu-item-name">{{ item.name }}</span>
                    <span class="menu-item-price">¥{{ item.price }}</span>
                  </div>
                </div>
              </div>
              <div class="menu-meal-time">
                <h4>晚餐</h4>
                <div class="menu-items">
                  <div v-for="(item, idx) in weeklyMenu.dinner[activeDay]" :key="idx" class="menu-item">
                    <span class="menu-item-name">{{ item.name }}</span>
                    <span class="menu-item-price">¥{{ item.price }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import * as XLSX from 'xlsx'

// 食堂数据
const foodData = ref(JSON.parse(localStorage.getItem('foodData') || JSON.stringify([
  ['第一食堂', '川菜、湘菜', '18', '800', `¥${(Math.random() * 10 + 15).toFixed(2)}`, { trend: Math.random() > 0.5 ? 'up' : 'down', value: (Math.random() * 3.4 + 0.5).toFixed(1) }],
  ['第二食堂', '粤菜、闽菜', '12', '600', `¥${(Math.random() * 10 + 15).toFixed(2)}`, { trend: Math.random() > 0.5 ? 'up' : 'down', value: (Math.random() * 3.4 + 0.5).toFixed(1) }],
  ['第三食堂', '江浙菜系', '10', '450', `¥${(Math.random() * 10 + 15).toFixed(2)}`, { trend: Math.random() > 0.5 ? 'up' : 'down', value: (Math.random() * 3.4 + 0.5).toFixed(1) }],
  ['清真食堂', '清真、西北菜系', '8', '350', `¥${(Math.random() * 10 + 15).toFixed(2)}`, { trend: Math.random() > 0.5 ? 'up' : 'down', value: (Math.random() * 3.4 + 0.5).toFixed(1) }],
  ['研究生食堂', '多地特色', '14', '500', `¥${(Math.random() * 10 + 15).toFixed(2)}`, { trend: Math.random() > 0.5 ? 'up' : 'down', value: (Math.random() * 3.4 + 0.5).toFixed(1) }],
  ['教工食堂', '家常菜、营养套餐', '10', '300', `¥${(Math.random() * 10 + 15).toFixed(2)}`, { trend: Math.random() > 0.5 ? 'up' : 'down', value: (Math.random() * 3.4 + 0.5).toFixed(1) }]
])))

// 示例一周菜单数据
const canteenMenus = {
  '第一食堂': {
    breakfast: [
      // 周一
      [
        { name: '包子(肉)', price: 2.5 },
        { name: '豆浆', price: 2.0 },
        { name: '茶叶蛋', price: 1.5 },
        { name: '油条', price: 1.5 },
        { name: '粥', price: 3.0 }
      ],
      // 周二
      [
        { name: '馒头', price: 1.0 },
        { name: '豆浆', price: 2.0 },
        { name: '煎蛋', price: 2.0 },
        { name: '小菜', price: 2.0 },
        { name: '粥', price: 3.0 }
      ],
      // 其他日期以此类推...
      [], [], [], [], []
    ],
    lunch: [
      // 周一
      [
        { name: '红烧肉套餐', price: 18.0 },
        { name: '鱼香肉丝', price: 15.0 },
        { name: '麻婆豆腐', price: 12.0 },
        { name: '青椒炒肉', price: 14.0 },
        { name: '米饭', price: 2.0 }
      ],
      // 周二
      [
        { name: '宫保鸡丁套餐', price: 16.0 },
        { name: '水煮鱼', price: 20.0 },
        { name: '家常豆腐', price: 12.0 },
        { name: '回锅肉', price: 15.0 },
        { name: '米饭', price: 2.0 }
      ],
      // 其他日期以此类推...
      [], [], [], [], []
    ],
    dinner: [
      // 周一
      [
        { name: '炸鸡套餐', price: 17.0 },
        { name: '蒜蓉西兰花', price: 12.0 },
        { name: '糖醋排骨', price: 16.0 },
        { name: '米饭', price: 2.0 }
      ],
      // 周二
      [
        { name: '红烧排骨套餐', price: 18.0 },
        { name: '清炒油麦菜', price: 10.0 },
        { name: '鱼香茄子', price: 12.0 },
        { name: '米饭', price: 2.0 }
      ],
      // 其他日期以此类推...
      [], [], [], [], []
    ]
  },
  // 其他食堂菜单可以根据需要添加
}

// 为其他食堂生成默认菜单
const generateDefaultMenu = () => {
  const defaultMenu = {
    breakfast: Array(7).fill().map(() => [
      { name: '包子/馒头', price: 2.0 },
      { name: '豆浆/牛奶', price: 2.5 },
      { name: '鸡蛋', price: 1.5 },
      { name: '粥', price: 3.0 }
    ]),
    lunch: Array(7).fill().map(() => [
      { name: '套餐A', price: 15.0 },
      { name: '套餐B', price: 18.0 },
      { name: '盖浇饭', price: 12.0 },
      { name: '面条', price: 10.0 },
      { name: '米饭', price: 2.0 }
    ]),
    dinner: Array(7).fill().map(() => [
      { name: '套餐A', price: 15.0 },
      { name: '套餐B', price: 18.0 },
      { name: '小炒', price: 13.0 },
      { name: '米饭', price: 2.0 }
    ])
  }
  return defaultMenu
}

// 弹窗状态
const showModal = ref(false)
const selectedCanteen = ref(null)
const activeDay = ref(0) // 默认显示周一菜单
const weeklyMenu = reactive({
  breakfast: [],
  lunch: [],
  dinner: []
})

// 过滤后的食堂数据
const filteredFoodData = computed(() => {
  return foodData.value
})

// 显示一周菜单
const showWeeklyMenu = (canteen) => {
  selectedCanteen.value = canteen
  const canteenName = canteen[0]
  
  // 获取该食堂的菜单数据
  const menu = canteenMenus[canteenName] || generateDefaultMenu()
  
  // 更新菜单数据
  weeklyMenu.breakfast = menu.breakfast
  weeklyMenu.lunch = menu.lunch
  weeklyMenu.dinner = menu.dinner
  
  activeDay.value = 0 // 重置为周一
  showModal.value = true
}

// 关闭弹窗
const closeModal = () => {
  showModal.value = false
  selectedCanteen.value = null
}

function handleExcelFile(e, dataRef, storageKey) {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (evt) => {
    const data = evt.target.result
    const workbook = XLSX.read(data, { type: 'binary' })
    const firstSheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[firstSheetName]
    const json = XLSX.utils.sheet_to_json(worksheet, { header: 1 })
    dataRef.value = json
    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify(json))
    }
  }
  reader.readAsBinaryString(file)
}

onMounted(() => {
  // 初始化逻辑
})
</script>

<style scoped>
.data-page {
  width: 100vw;
  max-width: 1440px;
  margin: 0 auto;
  min-height: 100vh;
  background: #f7f8fa;
  box-sizing: border-box;
  padding-top: 2px;
}
.page-header {
  padding: 2px 48px 48px;
  padding-top: 24px;
  padding-bottom: 30px;
}
.page-header h1 {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #4b9cff;
}
.page-header p {
  font-size: 16px;
  color: #666;
}

/* 统计卡片样式 */
.stats-cards {
  display: flex;
  gap: 16px;
  margin: 0px 48px 0;
  flex-wrap: wrap;
}
.stat-card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  padding: 16px;
  min-width: 160px;
  flex: 1;
  display: flex;
  align-items: center;
  gap: 16px;
}
.stat-icon {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.canteen-box {
  background-color: #4b9cff;
}
.window-box {
  background-color: #f978a6;
}
.ethnic-box {
  background-color: #6dbc49;
}
.price-box {
  background-color: #f0a742;
}
.stat-content {
  display: flex;
  flex-direction: column;
}
.stat-value {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}
.stat-label {
  font-size: 14px;
  color: #888;
  margin-top: 4px;
}

/* 数据内容区域样式 */
.data-content {
  padding: 24px 48px 48px;
}

/* 表格样式 */
.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 16px;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
}
.data-table th, .data-table td {
  padding: 12px 16px;
  text-align: left;
  border-bottom: 1px solid #eee;
}
.data-table th {
  background-color: #f7f8fa;
  font-weight: bold;
  color: #333;
}
.data-table tr:last-child td {
  border-bottom: none;
}
.data-table tr:hover {
  background-color: #f5f7fa;
}
.data-table td a {
  color: #1677ff;
  text-decoration: none;
}
.data-table td a:hover {
  text-decoration: underline;
}

.trend-up {
  color: #27ae60; /* Green */
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.trend-down {
  color: #c0392b; /* Red */
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

input[type="file"] {
  margin-bottom: 16px;
  padding: 8px;
  border: 1px dashed #ccc;
  border-radius: 4px;
  width: 300px;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 700px;
  max-height: 80vh;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.modal-header {
  padding: 16px 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.modal-header h3 {
  margin: 0;
  font-size: 18px;
  color: #333;
}
.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
}
.modal-body {
  padding: 20px;
  overflow-y: auto;
}

/* 菜单样式 */
.menu-tabs {
  display: flex;
  border-bottom: 1px solid #eee;
  margin-bottom: 16px;
  overflow-x: auto;
}
.menu-tab {
  padding: 10px 16px;
  cursor: pointer;
  font-size: 14px;
  border-bottom: 2px solid transparent;
  flex-shrink: 0;
}
.menu-tab.active {
  color: #1677ff;
  border-bottom-color: #1677ff;
  font-weight: 500;
}
.menu-content {
  padding-bottom: 16px;
}
.menu-meal-time {
  margin-bottom: 20px;
}
.menu-meal-time h4 {
  margin: 0 0 12px 0;
  font-size: 16px;
  color: #333;
  padding-bottom: 6px;
  border-bottom: 1px dashed #eee;
}
.menu-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
}
.menu-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  background-color: #f9f9f9;
  border-radius: 4px;
  font-size: 14px;
}
.menu-item-name {
  color: #333;
}
.menu-item-price {
  color: #ff6b6b;
  font-weight: 500;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .stats-cards {
    flex-direction: column;
  }
  .menu-items {
    grid-template-columns: 1fr;
  }
}
</style> 