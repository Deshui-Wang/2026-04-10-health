<template>
  <div class="data-page">
    <div class="page-header">
      <h1>数据中心 - 宿舍数据</h1>
      <p>AI赋能的宿舍管理系统精准绘制学生行为与习惯画像，依托数据中台与智能算法，动态构建个性化成长路径引擎，在安全、健康、社群、学习、生涯规划等多维场景中实现精准干预、资源匹配与能力孵化，驱动学生全面发展。</p>
    </div>
    
    <!-- 统计卡片区域 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon dorm-total-box">
          <!-- 宿舍总数图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M10,2v2H14V2ZM13,16h-2v4h2ZM20,10v2h2v-2ZM2,10h2v2H2ZM16.2,5.36l1.41-1.41l1.41,1.41L17.62,6.78ZM4.93,19.07l1.41-1.41l1.42,1.41l-1.42,1.42ZM19.07,19.07l-1.41-1.41l-1.42,1.41l1.42,1.42ZM6.36,5.36L4.93,3.93l1.42-1.42L7.76,3.93ZM12,6A6,6,0,1,0,18,12,6,6,0,0,0,12,6Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">580(7空)</div>
          <div class="stat-label">宿舍总数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon dorm-double-box">
          <!-- 2人间图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M16,11c1.66,0,2.99-1.34,2.99-3S17.66,5,16,5s-3,1.34-3,3S14.34,11,16,11z M8,11c1.66,0,2.99-1.34,2.99-3S9.66,5,8,5S5,6.34,5,8S6.34,11,8,11z M8,13c-2.33,0-7,1.17-7,3.5V19h14v-2.5C15,14.17,10.33,13,8,13z M16,13c-0.29,0-0.62,0.02-0.97,0.05c1.16,0.84,1.97,1.97,1.97,3.45V19h6v-2.5C23,14.17,18.33,13,16,13z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">150(1空)</div>
          <div class="stat-label">2人间</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon dorm-quad-box">
          <!-- 4人间图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M16,11c1.66,0,2.99-1.34,2.99-3S17.66,5,16,5c-1.66,0-3,1.34-3,3S14.34,11,16,11z M8,11c1.66,0,2.99-1.34,2.99-3S9.66,5,8,5C6.34,5,5,6.34,5,8S6.34,11,8,11z M8,13c-2.33,0-7,1.17-7,3.5V19h14v-2.5C15,14.17,10.33,13,8,13z M16,13c-0.29,0-0.62,0.02-0.97,0.05C16.19,13.89,17,15.02,17,16.5V19h6v-2.5C23,14.17,18.33,13,16,13z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">320(2空)</div>
          <div class="stat-label">4人间</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon dorm-six-box">
          <!-- 6人间图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12,12.75c1.63,0,3.07,0.39,4.24,0.9c1.08,0.48,2.76,0.48,3.84,0c0.65-0.29,1.15-0.71,1.41-1.25C19.93,10.47,16.27,9,12,9S4.07,10.47,2.51,12.4c0.26,0.54,0.76,0.96,1.41,1.25c1.08,0.48,2.76,0.48,3.84,0C8.93,13.14,10.37,12.75,12,12.75z M12,8c2.21,0,4-1.79,4-4s-1.79-4-4-4S8,1.79,8,4S9.79,8,12,8z M18,10.2c0.85,0,1.65-0.17,2.39-0.46C22.39,8.89,23,7.38,23,5.8c0-2.39-1.88-5.8-5-5.8c-1.55,0-2.94,0.97-3.75,2.47C17.24,3.31,18,6.4,18,8C18,8.83,18,9.6,18,10.2z M4.37,9.74C5.11,10.03,5.91,10.2,6.76,10.2c0,0,0-0.6,0-1.43c0-1.6,0.76-4.69,3.75-5.53C9.75,0.97,8.36,0,6.81,0C3.69,0,1.81,3.41,1.81,5.8C1.81,7.38,2.42,8.88,4.37,9.74z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">90(2空)</div>
          <div class="stat-label">6人间</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon dorm-graduate-box">

          <!-- 保修图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white"><path d="M19.43,12.98c0.04-0.32,0.07-0.64,0.07-0.98s-0.03-0.66-0.07-0.98l2.11-1.65c0.19-0.15,0.24-0.42,0.12-0.64l-2-3.46 c-0.12-0.22-0.39-0.3-0.61-0.22l-2.49,1c-0.52-0.4-1.08-0.73-1.69-0.98l-0.38-2.65C14.46,2.18,14.25,2,14,2h-4 c-0.25,0-0.46,0.18-0.49,0.42L9.13,5.07C8.52,5.32,7.96,5.66,7.44,6.05l-2.49-1c-0.22-0.08-0.49,0-0.61,0.22l-2,3.46 c-0.12,0.22-0.07,0.49,0.12,0.64l2.11,1.65C4.57,11.34,4.5,11.66,4.5,12s0.03,0.66,0.07,0.98l-2.11,1.65 c-0.19,0.15-0.24,0.42-0.12,0.64l2,3.46c0.12,0.22,0.39,0.3,0.61,0.22l2.49-1c0.52,0.4,1.08,0.73,1.69,0.98l0.38,2.65 C9.54,21.82,9.75,22,10,22h4c0.25,0,0.46-0.18,0.49-0.42l0.38-2.65c0.61-0.25,1.17-0.59,1.69-0.98l2.49,1 c0.22,0.08,0.49,0,0.61-0.22l2-3.46c0.12-0.22,0.07-0.49-0.12-0.64L19.43,12.98z M12,15.5c-1.93,0-3.5-1.57-3.5-3.5 s1.57-3.5,3.5-3.5s3.5,1.57,3.5,3.5S13.93,15.5,12,15.5z"/></svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">2</div>
          <div class="stat-label">报修</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon dorm-power-box">
          <!-- 耗电量图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white"><path d="M7,2v11h3v9l7-12h-4l4-8H7z"/></svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">1389 kWh/月</div>
          <div class="stat-label">耗电量</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon dorm-late-return-box">
          <!-- 晚归率图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white"><path d="M11.5,22C6.25,22,2,17.75,2,12.5S6.25,3,11.5,3c1.74,0,3.37,0.39,4.8,1.09c-1.55,0.85-2.8,2.23-3.6,3.91 c-0.8,1.68-1.2,3.59-1.2,5.5c0,1.91,0.4,3.82,1.2,5.5c0.8,1.68,2.05,3.06,3.6,3.91C14.87,21.61,13.24,22,11.5,22z"/></svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">11.7%</div>
          <div class="stat-label">晚归率</div>
        </div>
      </div>
    </div>
    
    <div class="data-content">
      <!-- 搜索区域 -->
      <div class="search-area">
        <div class="filter-row">
        <div class="search-box">
          <input 
            type="text" 
            v-model="keyword" 
            placeholder="搜索楼号、房间号..." 
            @input="filterDormData"
          />
          <button class="search-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
          </div>
          
          <div class="filter-item">
            <select v-model="filters.status" @change="filterDormData">
              <option value="">全部</option>
              <option value="报修">报修</option>
              <option value="空闲">空闲</option>
              <option value="封锁">封锁</option>
              <option value="正常">正常</option>
            </select>
          </div>
        </div>
      </div>
      
      <table class="data-table">
        <thead>
          <tr>
            <th>楼号</th>
            <th>房间号</th>
            <th>入驻性别</th>
            <th>总床位数</th>
            <th>入驻人数</th>
            <th>状态</th>
            <th>宿舍长</th>
            <th>用电量</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in paginatedData" :key="index">
            <td>{{ row[0] }}</td>
            <td>{{ row[1] }}</td>
            <td>{{ row[2] }}</td>
            <td>{{ row[3] }}</td>
            <td>
              <a href="#" @click.prevent="showResidents(row)">{{ row[4] }}</a>
            </td>
            <td>
              <span :class="getStatusClass(row[5])">{{ row[5] }}</span>
            </td>
            <td>{{ row[6] }}</td>
            <td>{{ row[7] }}</td>
          </tr>
        </tbody>
      </table>
      
      <!-- 分页区域 -->
      <div class="pagination" v-if="totalPages > 1">
        <button 
          class="page-btn" 
          :disabled="currentPage === 1" 
          @click="currentPage = 1"
        >首页</button>
        
        <button 
          class="page-btn" 
          :disabled="currentPage === 1" 
          @click="prevPage"
        >上一页</button>
        
        <div class="page-numbers">
          <span v-for="page in displayedPages" :key="page" 
                :class="['page-number', { active: page === currentPage }]"
                @click="currentPage = page">
            {{ page }}
          </span>
        </div>
        
        <button 
          class="page-btn" 
          :disabled="currentPage === totalPages" 
          @click="nextPage"
        >下一页</button>
        
        <button 
          class="page-btn" 
          :disabled="currentPage === totalPages" 
          @click="currentPage = totalPages"
        >末页</button>
        
        <span class="page-info">{{ currentPage }} / {{ totalPages }} 页</span>
      </div>
      
      <!-- 宿舍入驻人员弹窗 -->
      <div class="modal-overlay" v-if="showModal" @click="closeModal">
        <div class="modal-content" @click.stop>
          <div class="modal-header">
            <h3>{{ selectedDorm ? `${selectedDorm[0]}栋 ${selectedDorm[1]} 入住人员` : '入住人员' }}</h3>
            <button class="close-btn" @click="closeModal">×</button>
          </div>
          <div class="modal-body">
            <table class="residents-table">
              <thead>
                <tr>
                  <th>床位号</th>
                  <th>学号</th>
                  <th>姓名</th>
                  <th>学院</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(resident, idx) in dormResidents" :key="idx">
                  <td>{{ resident.bed }}</td>
                  <td>{{ resident.studentId }}</td>
                  <td>{{ resident.name }}</td>
                  <td>{{ resident.college }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted, watch } from 'vue'
import * as XLSX from 'xlsx'

// 宿舍数据
const dormData = ref(JSON.parse(localStorage.getItem('dormData') || JSON.stringify([
  ['A', 'A101', '男寝', '4', '4', '正常', '张三', `${Math.floor(Math.random() * 51) + 50}`],
  ['A', 'A102', '男寝', '4', '3', '正常', '李四', `${Math.floor(Math.random() * 51) + 50}`],
  ['A', 'A201', '男寝', '6', '5', '正常', '王五', `${Math.floor(Math.random() * 51) + 50}`],
  ['A', 'A202', '男寝', '6', '6', '报修', '赵六', `${Math.floor(Math.random() * 51) + 50}`],
  ['B', 'B101', '女寝', '4', '4', '正常', '孙七', `${Math.floor(Math.random() * 51) + 50}`],
  ['B', 'B102', '女寝', '4', '2', '正常', '钱八', `${Math.floor(Math.random() * 51) + 50}`],
  ['B', 'B201', '女寝', '4', '0', '空闲', '', `${Math.floor(Math.random() * 51) + 50}`],
  ['B', 'B202', '女寝', '4', '4', '正常', '吴九', `${Math.floor(Math.random() * 51) + 50}`],
  ['C', 'C101', '男寝', '2', '2', '正常', '郑十', `${Math.floor(Math.random() * 51) + 50}`],
  ['C', 'C102', '男寝', '2', '1', '正常', '冯一', `${Math.floor(Math.random() * 51) + 50}`],
  ['C', 'C201', '女寝', '2', '2', '正常', '陈二', `${Math.floor(Math.random() * 51) + 50}`],
  ['C', 'C202', '女寝', '2', '0', '封锁', '', `${Math.floor(Math.random() * 51) + 50}`],
  ['D', 'D101', '男寝', '4', '4', '正常', '蒋三', `${Math.floor(Math.random() * 51) + 50}`],
  ['D', 'D102', '男寝', '6', '5', '报修', '沈四', `${Math.floor(Math.random() * 51) + 50}`],
  ['D', 'D103', '男寝', '6', '6', '正常', '韩五', `${Math.floor(Math.random() * 51) + 50}`],
  ['D', 'D201', '女寝', '4', '2', '正常', '杨六', `${Math.floor(Math.random() * 51) + 50}`],
  ['D', 'D202', '女寝', '4', '4', '正常', '朱七', `${Math.floor(Math.random() * 51) + 50}`],
  ['D', 'D301', '女寝', '4', '3', '正常', '秦八', `${Math.floor(Math.random() * 51) + 50}`],
  ['D', 'D302', '女寝', '2', '2', '正常', '许九', `${Math.floor(Math.random() * 51) + 50}`],
  ['D', 'D401', '男寝', '2', '0', '空闲', '', `${Math.floor(Math.random() * 51) + 50}`]
])))

// 模拟宿舍入住人员数据
const dormResidentsData = {
  'A101': [
    { bed: '1号床', studentId: '2020010101', name: '张三', college: '计算机学院' },
    { bed: '2号床', studentId: '2020010102', name: '李明', college: '计算机学院' },
    { bed: '3号床', studentId: '2020010103', name: '王华', college: '计算机学院' },
    { bed: '4号床', studentId: '2020010104', name: '赵强', college: '计算机学院' }
  ],
  'A102': [
    { bed: '1号床', studentId: '2020010105', name: '李四', college: '经济学院' },
    { bed: '2号床', studentId: '2020010106', name: '陈勇', college: '经济学院' },
    { bed: '3号床', studentId: '2020010107', name: '杨光', college: '经济学院' }
  ],
  // 其他宿舍的入住人员数据可以根据需要添加
}

// 筛选相关状态
const keyword = ref('')
const filters = reactive({
  status: '',         // 宿舍状态
})

const currentPage = ref(1);
const pageSize = ref(10);

// 入住人员弹窗相关
const showModal = ref(false)
const selectedDorm = ref(null)
const dormResidents = ref([])

// 过滤后的宿舍数据
const filteredDormData = computed(() => {
  let filtered = dormData.value
  
  // 关键字搜索
  if (keyword.value) {
    const search = keyword.value.toLowerCase()
    filtered = filtered.filter(row => {
      return (row[0] && row[0].toString().toLowerCase().includes(search)) || // 楼号
             (row[1] && row[1].toString().toLowerCase().includes(search))    // 房间号
    })
  }
  
  // 应用其他筛选条件
  if (filters.status) {
    filtered = filtered.filter(row => row[5] === filters.status)
  }
  
  return filtered
})

const totalPages = computed(() => {
  return Math.ceil(filteredDormData.value.length / pageSize.value);
});

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredDormData.value.slice(start, end);
});

// 显示的页码按钮
const displayedPages = computed(() => {
  const pages = [];
  const maxDisplayed = 5; // 最多显示5个页码
  
  if (totalPages.value <= maxDisplayed) {
    // 如果总页数小于等于5，显示所有页码
    for (let i = 1; i <= totalPages.value; i++) {
      pages.push(i);
    }
  } else {
    // 否则显示当前页附近的页码
    let start = Math.max(currentPage.value - 2, 1);
    let end = Math.min(start + maxDisplayed - 1, totalPages.value);
    
    // 如果end到了最大值，调整start
    if (end === totalPages.value) {
      start = Math.max(end - maxDisplayed + 1, 1);
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
  }
  
  return pages;
});

watch([keyword, () => filters.status], () => {
  currentPage.value = 1;
});

// 过滤宿舍数据
const filterDormData = () => {
  // 筛选已通过计算属性 filteredDormData 实现
}

const getStatusClass = (status) => {
  if (status === '正常') return 'status-badge status-normal';
  if (status === '报修') return 'status-badge status-repair';
  if (status === '空闲') return 'status-badge status-vacant';
  if (status === '封锁') return 'status-badge status-locked';
  return '';
};

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--;
  }
};

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++;
  }
};

// 重置筛选条件
const resetFilters = () => {
  keyword.value = ''
  Object.keys(filters).forEach(key => {
    filters[key] = ''
  })
}

// 显示宿舍入住人员信息
const showResidents = (dorm) => {
  selectedDorm.value = dorm
  const roomId = dorm[1]
  
  // 获取该宿舍的入住人员数据
  if (dormResidentsData[roomId]) {
    dormResidents.value = dormResidentsData[roomId]
  } else {
    // 如果没有找到数据，生成模拟数据
    const currentOccupants = parseInt(dorm[4]) || 0
    const residents = []
    
    for (let i = 1; i <= currentOccupants; i++) {
      residents.push({
        bed: `${i}号床`,
        studentId: `202001${Math.floor(1000 + Math.random() * 9000)}`,
        name: `学生${i}`,
        college: ['计算机学院', '经济学院', '外国语学院', '材料科学学院'][Math.floor(Math.random() * 4)]
      })
    }
    
    dormResidents.value = residents
  }
  
  showModal.value = true
}

// 关闭弹窗
const closeModal = () => {
  showModal.value = false
  selectedDorm.value = null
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
.dorm-total-box {
  background-color: #4b9cff;
}
.dorm-double-box {
  background-color: #f978a6;
}
.dorm-quad-box {
  background-color: #6dbc49;
}
.dorm-six-box {
  background-color: #f0a742;
}
.dorm-graduate-box {
  background-color: #9254de;
}
.dorm-maintenance-box {
  background-color: #f39c12;
}
.dorm-power-box {
  background-color: #3498db;
}
.dorm-late-return-box {
  background-color: #5d6d7e;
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

/* 搜索区样式 */
.search-area {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.search-box {
  display: flex;
  flex-grow: 1;
}
.search-box input {
  flex: 1;
  padding: 10px 16px;
  border: 1px solid #ddd;
  border-radius: 4px 0 0 4px;
  font-size: 14px;
  outline: none;
}
.search-btn {
  background: #1677ff;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  padding: 0 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.filter-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: flex-end;
}
.filter-item {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 150px;
}
.filter-item label {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
}
.filter-item select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background-color: #fff;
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

.status-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  color: white;
  font-weight: 500;
  white-space: nowrap;
}
.status-normal {
  background-color: #27ae60;
}
.status-repair {
  background-color: #f39c12;
}
.status-vacant {
  background-color: #3498db;
}
.status-locked {
  background-color: #c0392b;
}

/* 分页控件样式 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 24px;
  gap: 8px;
}
.page-btn {
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 4px;
  padding: 8px 12px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}
.page-btn:hover:not(:disabled) {
  color: #1677ff;
  border-color: #1677ff;
}
.page-btn:disabled {
  color: #ccc;
  cursor: not-allowed;
}
.page-numbers {
  display: flex;
  gap: 4px;
}
.page-number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}
.page-number:hover {
  background: #f0f5ff;
  color: #1677ff;
}
.page-number.active {
  background: #1677ff;
  color: #fff;
  font-weight: bold;
}
.page-info {
  margin-left: 12px;
  color: #666;
  font-size: 14px;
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
  max-width: 600px;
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
.residents-table {
  width: 100%;
  border-collapse: collapse;
}
.residents-table th, .residents-table td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid #eee;
}
.residents-table th {
  background-color: #f7f8fa;
  font-weight: bold;
  color: #333;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
  }
  .filter-item {
    width: 100%;
  }
}
</style> 