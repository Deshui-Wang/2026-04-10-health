<template>
  <div class="data-page">
    <div class="page-header">
      <h1>数据中心 - 图书馆借阅概览</h1>
      <p>依托AI智能化赋能，驱动跨学科知识高效供给与深度挖掘，构建动态优化的学习路径与能力图谱，成为支撑学生全面成长与终身发展的核心路径引擎。</p>
    </div>
    
    <!-- 统计卡片区域 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon library-box">
          <!-- 图书馆总数图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12 3L1 9l11 6 9-4.91V17h2V9M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">5</div>
          <div class="stat-label">图书馆总数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon books-box">
          <!-- 图书总数图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M19 2L14 6.5V17.5L19 13V2M6.5 5C4.55 5 2.45 5.4 1 6.5V21.16C1 21.41 1.25 21.67 1.5 21.67C1.6 21.67 1.65 21.59 1.75 21.59C3.1 20.94 5.05 20.5 6.5 20.5C8.45 20.5 10.55 20.9 12 22C13.35 21.15 15.8 20.5 17.5 20.5C19.15 20.5 20.85 20.81 22.25 21.56C22.35 21.61 22.4 21.59 22.5 21.59C22.75 21.59 23 21.34 23 21.09V6.5C22.4 6.05 21.75 5.75 21 5.5V19C19.9 18.65 18.7 18.5 17.5 18.5C15.8 18.5 13.35 19.15 12 20V6.5C10.55 5.4 8.45 5 6.5 5Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">821,450</div>
          <div class="stat-label">图书总数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon borrow-box">
          <!-- 借阅总人次图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">352,680</div>
          <div class="stat-label">借阅总人次</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon star-box">
          <!-- 本月借阅明星图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">李明（计算机学院）</div>
          <div class="stat-label">本月借阅明星</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon blacklist-box">
          <!-- 借阅黑名单图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M15.5,8L14,9.5L11.5,7L10,8.5L12.5,11L10,13.5L11.5,15L14,12.5L16.5,15L18,13.5L15.5,11L18,8.5L16.5,7L14,9.5Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">25</div>
          <div class="stat-label">借阅黑名单</div>
        </div>
      </div>
    </div>
    
    <div class="data-content">
      <!-- 搜索区域 -->
      <div class="search-area">
        <div class="search-box">
          <input 
            class="search-input"
            type="text" 
            v-model="keyword" 
            placeholder="搜索借阅编号、学号、姓名..." 
            @input="filterBorrowData"
          />
          <button class="search-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
        
        <input type="date" v-model="filters.borrowDate" @change="filterBorrowData" class="filter-select" />
        
        <select v-model="filters.returnStatus" @change="filterBorrowData" class="filter-select">
          <option value="">全部还书状态</option>
          <option value="已归还">已归还</option>
          <option value="未归还">未归还</option>
          <option value="逾期">逾期</option>
        </select>
        <button class="reset-btn" @click="resetFilters">重置筛选</button>
      </div>
      
      <table class="data-table">
        <thead>
          <tr>
            <th>借阅编号</th>
            <th>读者学号</th>
            <th>读者姓名</th>
            <th>读者院系</th>
            <th>读者班级</th>
            <th>读者手机号</th>
            <th>借阅明细</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in paginatedData" :key="index">
            <td>{{ row.borrowId }}</td>
            <td>{{ row.studentId }}</td>
            <td>{{ row.name }}</td>
            <td>{{ row.department }}</td>
            <td>{{ row.className }}</td>
            <td>{{ row.phone }}</td>
            <td>
              <button class="detail-btn" @click="showBorrowDetails(row)">查看明细</button>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- 分页控件 -->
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
      
      <!-- 借阅明细弹窗 -->
      <div class="modal-overlay" v-if="showModal" @click="closeModal">
        <div class="modal-content" @click.stop>
          <div class="modal-header">
            <h3>{{ selectedBorrow ? `${selectedBorrow.name} 的借阅明细` : '借阅明细' }}</h3>
            <button class="close-btn" @click="closeModal">×</button>
          </div>
          <div class="modal-body">
            <div class="borrower-info" v-if="selectedBorrow">
              <div><strong>学号：</strong>{{ selectedBorrow.studentId }}</div>
              <div><strong>姓名：</strong>{{ selectedBorrow.name }}</div>
              <div><strong>院系：</strong>{{ selectedBorrow.department }}</div>
              <div><strong>班级：</strong>{{ selectedBorrow.className }}</div>
            </div>
            <table class="detail-table">
              <thead>
                <tr>
                  <th>图书编号</th>
                  <th>图书名称</th>
                  <th>借出日期</th>
                  <th>应还日期</th>
                  <th>实还日期</th>
                  <th>状态</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(detail, idx) in borrowDetails" :key="idx" :class="{ overdue: isOverdueRecord(detail) }">
                  <td>{{ detail.bookId }}</td>
                  <td>{{ detail.bookName }}</td>
                  <td>{{ detail.borrowDate }}</td>
                  <td>{{ detail.dueDate }}</td>
                  <td>{{ detail.returnDate || '未归还' }}</td>
                  <td>{{ getBorrowStatus(detail) }}</td>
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

// 创建示例借阅数据 - 20条记录
const generateBookData = () => {
  const departments = ['计算机学院', '经济学院', '外国语学院', '材料科学学院', '机械工程学院'];
  const classNames = [
    '计科2101班', '计科2102班', '软工2101班', '软工2102班', 
    '经济2001班', '经济2002班', '英语2101班', '材料2201班', '机械2101班'
  ];
  const names = [
    '李明', '张伟', '王芳', '赵丽', '刘强', '陈晓', '杨华', '周燕', '吴军', 
    '郑洋', '黄磊', '孙佳', '朱琳', '胡杰', '高涛', '林波', '徐勇', '马丽', '谢涛', '韩梅'
  ];
  const bookNames = [
    '计算机网络原理', '高等数学', '大学英语', '数据结构', '操作系统', 
    '微积分', '经济学原理', '现代文学', '材料科学基础', '机械设计',
    '人工智能导论', '数据库系统', '软件工程', '编译原理', '离散数学',
    '物理学', '化学基础', '市场营销学', '管理学原理', '会计学基础'
  ];
  
  // 生成手机号
  const generatePhone = () => {
    return `1${Math.floor(Math.random() * 10)}${Math.random().toString().substr(2, 9)}`;
  };
  
  // 生成日期
  const generateDate = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const randomDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    return randomDate.toISOString().split('T')[0];
  };
  
  const data = [];
  for (let i = 1; i <= 20; i++) {
    const studentId = `2021${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    const department = departments[Math.floor(Math.random() * departments.length)];
    const className = classNames[Math.floor(Math.random() * classNames.length)];
    const name = names[Math.floor(Math.random() * names.length)];
    
    // 为每个借阅记录生成1-3本书的借阅明细
    const bookCount = Math.floor(Math.random() * 3) + 1;
    const borrowDetails = [];
    
    for (let j = 0; j < bookCount; j++) {
      const bookId = `BK${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
      const bookName = bookNames[Math.floor(Math.random() * bookNames.length)];
      const borrowDate = generateDate('2023-01-01', '2023-10-01');
      
      // 应还日期是借出日期后的30天
      const dueDate = new Date(borrowDate);
      dueDate.setDate(dueDate.getDate() + 30);
      const dueDateStr = dueDate.toISOString().split('T')[0];
      
      // 70%的概率已归还，30%未归还
      let returnDate = null;
      if (Math.random() < 0.7) {
        returnDate = generateDate(borrowDate, '2023-10-30');
      }
      
      borrowDetails.push({
        bookId,
        bookName,
        borrowDate,
        dueDate: dueDateStr,
        returnDate
      });
    }
    
    data.push({
      borrowId: `BR${i.toString().padStart(4, '0')}`,
      studentId,
      name,
      department,
      className,
      phone: generatePhone(),
      details: borrowDetails
    });
  }
  
  return data;
};

// 借阅数据
const bookData = ref(JSON.parse(localStorage.getItem('bookData') || 'null') || generateBookData());

// 保存到localStorage
if (!localStorage.getItem('bookData')) {
  localStorage.setItem('bookData', JSON.stringify(bookData.value));
}

// 过滤和搜索状态
const keyword = ref('');
const showAdvancedFilters = ref(false);
const filters = reactive({
  borrowDate: '',
  returnStatus: '',
});

// 分页相关
const currentPage = ref(1);
const pageSize = ref(10);

// 弹窗状态
const showModal = ref(false);
const selectedBorrow = ref(null);
const borrowDetails = ref([]);

// 过滤数据
const filteredBookData = computed(() => {
  let result = [...bookData.value];
  
  // 关键字搜索
  if (keyword.value) {
    const search = keyword.value.toLowerCase();
    result = result.filter(item => 
      item.borrowId.toLowerCase().includes(search) || 
      item.studentId.toLowerCase().includes(search) || 
      item.name.toLowerCase().includes(search) ||
      item.phone.toLowerCase().includes(search)
    );
  }
  
  // 应用筛选条件
  if (filters.borrowDate) {
    result = result.filter(item => 
      item.details.some(detail => detail.borrowDate === filters.borrowDate)
    );
  }
  
  if (filters.returnStatus) {
    if (filters.returnStatus === '已归还') {
      result = result.filter(item => 
        item.details.every(detail => detail.returnDate !== null)
      );
    } else if (filters.returnStatus === '未归还') {
      result = result.filter(item => 
        item.details.some(detail => detail.returnDate === null)
      );
    } else if (filters.returnStatus === '逾期') {
      result = result.filter(item => 
        item.details.some(detail => {
          if (!detail.returnDate) {
            return new Date() > new Date(detail.dueDate);
          } else {
            return new Date(detail.returnDate) > new Date(detail.dueDate);
          }
        })
      );
    }
  }
  
  return result;
});

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(filteredBookData.value.length / pageSize.value);
});

// 计算当前页显示的数据
const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredBookData.value.slice(start, end);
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

watch([keyword, filters], () => {
  currentPage.value = 1;
}, { deep: true });

// 过滤借阅数据
const filterBorrowData = () => {
  // 使用计算属性 filteredBookData 实现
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
  keyword.value = '';
  Object.keys(filters).forEach(key => {
    filters[key] = '';
  });
};

// 显示借阅明细
const showBorrowDetails = (borrow) => {
  selectedBorrow.value = borrow;
  borrowDetails.value = borrow.details;
  showModal.value = true;
};

// 关闭弹窗
const closeModal = () => {
  showModal.value = false;
  selectedBorrow.value = null;
  borrowDetails.value = [];
};

// 检查是否逾期
const isOverdueRecord = (detail) => {
  if (!detail.returnDate) {
    return new Date() > new Date(detail.dueDate);
  } else {
    return new Date(detail.returnDate) > new Date(detail.dueDate);
  }
};

// 获取借阅状态
const getBorrowStatus = (detail) => {
  if (!detail.returnDate) {
    return new Date() > new Date(detail.dueDate) ? '逾期未还' : '借阅中';
  } else {
    return new Date(detail.returnDate) > new Date(detail.dueDate) ? '逾期归还' : '已归还';
  }
};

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
});
</script>

<style scoped>
.data-page {
  width: 100vw;
  max-width: 1440px;
  margin: 0 auto;
  background-color: #f5f7fa;
  box-sizing: border-box;
  min-height: 100vh;
  padding-top: 2px;
}
.page-header {
  padding: 2px 48px 48px;
  padding-top: 24px;
  padding-bottom: 30px;
}
.page-header h1 {
  font-size: 28px;
  color: #4b9cff;
  font-weight: bold;
  margin-bottom: 8px;
}
.page-header p {
  font-size: 18px;
  color: #666;
}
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
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  background-color: #409eff; /* A primary color for icons */
}
.stat-icon.library-box { background-color: #409eff; }
.stat-icon.books-box { background-color: #67c23a; }
.stat-icon.borrow-box { background-color: #e6a23c; }
.stat-icon.star-box { background-color: #f56c6c; }
.stat-icon.blacklist-box { background-color: #909399; }
.stat-content {
  flex-grow: 1;
}
.stat-value {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
}
.stat-label {
  font-size: 14px;
  color: #999;
}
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
  display: flex;
  gap: 16px;
  align-items: center;
}

.search-box {
  display: flex;
  flex: 1;
  min-width: 250px;
}

.search-input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-right: none;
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
  transition: background-color 0.2s;
}
.search-btn:hover {
  background: #409eff;
}

.filter-select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background-color: #fff;
  min-width: 180px;
  cursor: pointer;
  white-space: nowrap;
}

.reset-btn {
  background: #f7f7f7;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 8px 16px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  white-space: nowrap;
}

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
input[type="file"] {
  margin-bottom: 16px;
  padding: 8px;
  border: 1px dashed #ccc;
  border-radius: 4px;
  width: 300px;
}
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
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.2);
  width: 90%;
  max-width: 800px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #eee;
  background-color: #f7f8fa;
}
.modal-header h3 {
  font-size: 20px;
  color: #333;
  margin: 0;
}
.close-btn {
  background-color: #f0f2f5;
  border: none;
  border-radius: 8px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #999;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.close-btn:hover {
  background-color: #e0e2e6;
}
.modal-body {
  padding: 24px;
  overflow-y: auto;
  flex-grow: 1;
}
.borrower-info {
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}
.borrower-info div {
  margin-bottom: 8px;
  font-size: 16px;
  color: #555;
}
.borrower-info div strong {
  color: #333;
  font-weight: bold;
}
.detail-table {
  width: 100%;
  border-collapse: collapse;
}
.detail-table th, .detail-table td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid #eee;
}
.detail-table th {
  background-color: #f7f8fa;
  font-weight: bold;
  color: #333;
}
.detail-table tr:last-child td {
  border-bottom: none;
}
.detail-table tr:hover {
  background-color: #f5f7fa;
}
.detail-btn {
  background-color: #1677ff;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 12px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}
.detail-btn:hover {
  background-color: #66b1ff;
}
.overdue {
  background-color: #fffbe6; /* A light yellow for overdue records */
  color: #e6a23c; /* A warning color for overdue status */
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
</style> 