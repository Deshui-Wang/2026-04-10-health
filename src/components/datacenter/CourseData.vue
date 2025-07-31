<template>
  <div class="data-page">
    <div class="page-header">
      <h1>数据中心 - 课程数据</h1>
      <p>AI赋能学校：通过智能分析课程数据，驱动资源高效配置与课程体系持续优化，实现精细化、智能化管理。</p>
    </div>
    
    <!-- 统计卡片区域 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon course-box">
          <!-- 课程总数图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12 3L1 9L5 11.18V17.18L12 21L19 17.18V11.18L21 10.09V17H23V9L12 3ZM18.82 9L12 12.72L5.18 9L12 5.28L18.82 9Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ courseStats.totalCourses }}</div>
          <div class="stat-label">课程总数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon college-box">
          <!-- 学院总数图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12 3L1 9L12 15L21 10.09V17H23V9M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ courseStats.totalColleges }}</div>
          <div class="stat-label">学院总数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon teacher-box">
          <!-- 教师总数图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M20 17a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H9.46c.35.61.54 1.3.54 2h10v11h-9v2h9zM15 7v2H9v2h6v2l3-3-3-3zM4 3c-1.11 0-2 .89-2 2v14c0 1.11.89 2 2 2h14c1.11 0 2-.89 2-2v-2h-2v2H4V5h5V3H4z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ courseStats.totalTeachers }}</div>
          <div class="stat-label">教师总数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon credit-box">
          <!-- 平均学分图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ courseStats.averageCredits.toFixed(1) }}</div>
          <div class="stat-label">平均学分</div>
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
            placeholder="搜索课程编号、名称、教师..." 
            @input="filterCourses"
          />
          <button class="search-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
        <select class="filter-select" v-model="filters.type" @change="filterCourses">
          <option value="">全部课程类别</option>
          <option value="必修">必修</option>
          <option value="选修">选修</option>
          <option value="通识课">通识课</option>
          <option value="实验课">实验课</option>
        </select>
        <select class="filter-select" v-model="filters.college" @change="filterCourses">
          <option value="">全部开课学院</option>
          <option v-for="college in collegeOptions" :key="college" :value="college">{{ college }}</option>
        </select>
        <button class="reset-btn" @click="resetFilters">重置筛选</button>
      </div>
      
      <table class="data-table">
        <thead>
          <tr>
            <th>课程编号</th>
            <th>课程名称</th>
            <th>课程类型</th>
            <th>学分</th>
            <th>课程简介</th>
            <th>所属院系</th>
            <th>课程大纲</th>
            <th>学时</th>
            <th>先修课程</th>
            <th>授课教师</th>
            <th>学生数</th>
            <th>教学安排</th>
            <th>成绩管理</th>
            <th>绩点</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="course in paginatedData" :key="course.id">
            <td>{{ course.id }}</td>
            <td>{{ course.name }}</td>
            <td>{{ course.type }}</td>
            <td>{{ course.credits }}</td>
            <td><button class="link-btn" @click="showModal('课程简介', course.description)">查看</button></td>
            <td>{{ course.department }}</td>
            <td><button class="link-btn" @click="showModal('课程大纲', course.syllabus)">查看</button></td>
            <td>{{ course.hours }}</td>
            <td><button class="link-btn" @click="showModal('先修课程', course.prerequisites)">查看</button></td>
            <td><button class="link-btn" @click="showModal('授课教师', course.teachers)">查看</button></td>
            <td>{{ course.studentCount }}</td>
            <td><button class="link-btn" @click="showModal('教学安排', course.schedule)">查看</button></td>
            <td><button class="link-btn" @click="showModal('成绩管理', course.grades)">查看</button></td>
            <td>{{ course.gpa }}</td>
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
          @click="currentPage--"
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
          @click="currentPage++"
        >下一页</button>
        
        <button 
          class="page-btn" 
          :disabled="currentPage === totalPages" 
          @click="currentPage = totalPages"
        >末页</button>
        
        <span class="page-info">{{ currentPage }} / {{ totalPages }} 页</span>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="isModalVisible" class="modal-overlay" @click.self="closeModal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ modalTitle }}</h3>
          <button @click="closeModal" class="close-btn">&times;</button>
        </div>
        <div class="modal-body">
          <div v-if="modalTitle === '课程大纲' && typeof modalContent === 'object'">
            <div class="detail-section">
              <h4 class="detail-title">教学目标</h4>
              <p class="detail-content">{{ modalContent.objective }}</p>
            </div>
            <div class="detail-section">
              <h4 class="detail-title">章节安排</h4>
              <p class="detail-content">{{ modalContent.chapters }}</p>
            </div>
            <div class="detail-section">
              <h4 class="detail-title">考核方式</h4>
              <p class="detail-content">{{ modalContent.assessment }}</p>
            </div>
          </div>
          <div v-else-if="modalTitle === '先修课程' && Array.isArray(modalContent)">
            <div v-if="!modalContent.length || modalContent[0].id === 'N/A'">
              <p class="detail-content">无先修课程要求。</p>
            </div>
            <ul v-else class="prerequisites-list">
              <li v-for="course in modalContent" :key="course.id">
                {{ course.id }} - {{ course.name }}
              </li>
            </ul>
          </div>
          <div v-else-if="modalTitle === '授课教师' && Array.isArray(modalContent)">
            <div v-if="!modalContent.length" class="detail-content">
              暂无授课教师信息。
            </div>
            <table v-else class="detail-table">
              <thead>
                <tr>
                  <th>教师编号</th>
                  <th>姓名</th>
                  <th>职称</th>
                  <th>院系</th>
                  <th>联系方式</th>
                  <th>研究方向</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="teacher in modalContent" :key="teacher.id">
                  <td>{{ teacher.id }}</td>
                  <td>{{ teacher.name }}</td>
                  <td>{{ teacher.title }}</td>
                  <td>{{ teacher.department }}</td>
                  <td>{{ teacher.contact }}</td>
                  <td>{{ teacher.research }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else-if="modalTitle === '教学安排' && Array.isArray(modalContent)">
            <div v-if="!modalContent.length" class="detail-content">
              暂无教学安排信息。
            </div>
            <table v-else class="detail-table">
              <thead>
                <tr>
                  <th>开课编号</th>
                  <th>学期</th>
                  <th>授课教师</th>
                  <th>上课周期</th>
                  <th>上课班级</th>
                  <th>最大选课人数</th>
                  <th>当前选课人数</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in modalContent" :key="item.id">
                  <td>{{ item.id }}</td>
                  <td>{{ item.semester }}</td>
                  <td>{{ item.teacher }}</td>
                  <td>{{ item.weeks }}</td>
                  <td>{{ item.class }}</td>
                  <td>{{ item.max }}</td>
                  <td>{{ item.current }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div v-else-if="modalTitle === '成绩管理' && typeof modalContent === 'object'">
            <div class="grade-summary">
              <span><strong>通过率:</strong> {{ modalContent.passRate }}</span>
              <span><strong>挂科率:</strong> {{ modalContent.failRate }}</span>
            </div>
            
            <div class="class-selector">
              <label for="class-select">选择班级:</label>
              <select id="class-select" v-model="selectedClassForGrades">
                <option v-for="detail in modalContent.details" :key="detail.className" :value="detail.className">
                  {{ detail.className }}
                </option>
              </select>
            </div>

            <table class="detail-table">
              <thead>
                <tr>
                  <th>学号</th>
                  <th>姓名</th>
                  <th>成绩</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="student in paginatedGradeStudents" :key="student.id">
                  <td>{{ student.id }}</td>
                  <td>{{ student.name }}</td>
                  <td>{{ student.score }}</td>
                </tr>
              </tbody>
            </table>
            <div class="modal-pagination" v-if="gradeTotalPages > 1">
              <button class="page-btn" :disabled="gradeCurrentPage === 1" @click="gradeCurrentPage--">上一页</button>
              <span class="page-info">{{ gradeCurrentPage }} / {{ gradeTotalPages }}</span>
              <button class="page-btn" :disabled="gradeCurrentPage === gradeTotalPages" @click="gradeCurrentPage++">下一页</button>
            </div>
          </div>
          <pre v-else-if="typeof modalContent === 'object'">{{ JSON.stringify(modalContent, null, 2) }}</pre>
          <div v-else>{{ modalContent }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted, watch } from 'vue'

// --- 数据生成 ---
const courseTypes = ['必修', '选修', '通识课', '实验课'];
const departments = ['计算机学院', '经济学院', '外国语学院', '材料科学学院', '机械工程学院', '理学院', '艺术学院'];
const teacherNames = ['张伟', '李娜', '王芳', '刘洋', '陈静', '杨勇', '赵磊', '周敏', '王玉', '于硕', '曾凡', '张晓燕'];
const courseNames = [
  '高等数学', '线性代数', '大学物理', '面向对象程序设计', '数据结构与算法', 
  '操作系统原理', '计算机网络', '数据库系统', '编译原理', '软件工程', '人工智能导论',
  '数字逻辑设计', '产品设计', '宏观经济学', '微观经济学', '金融学', '大学英语', '科技英语'
];

function generateCourseData(count) {
  const data = [];
  for (let i = 1; i <= count; i++) {
    const courseName = courseNames[Math.floor(Math.random() * courseNames.length)];
    const department = departments[Math.floor(Math.random() * departments.length)];
    const studentCount = Math.floor(Math.random() * 100) + 50;

    // 为每门课程生成1到3名教师
    const numTeachers = Math.floor(Math.random() * 3) + 1;
    const courseTeachers = [];
    const usedTeacherNames = new Set();
    const titles = ['教授', '副教授', '讲师', '助教'];
    const researches = ['计算机视觉', '机器学习', '自然语言处理', '数据挖掘', '网络安全', '金融工程', '国际贸易理论'];

    for (let j = 0; j < numTeachers; j++) {
      let teacherName;
      do {
        teacherName = teacherNames[Math.floor(Math.random() * teacherNames.length)];
      } while (usedTeacherNames.has(teacherName));
      usedTeacherNames.add(teacherName);

      courseTeachers.push({
        id: `T${1000 + i * 4 + j}`, // 确保教师ID唯一
        name: teacherName,
        title: titles[Math.floor(Math.random() * titles.length)],
        department: department,
        contact: `${teacherName.toLowerCase().replace(/\s/g, '')}${j}@example.com`,
        research: researches[Math.floor(Math.random() * researches.length)]
      });
    }
    
    // 生成1-2个教学安排
    const numSchedules = Math.floor(Math.random() * 2) + 1;
    const schedules = [];
    let totalStudentsInSchedules = 0;
    for (let k = 0; k < numSchedules; k++) {
      const classIndex = i % 3 + 1 + k;
      const scheduleStudentCount = Math.floor(studentCount / numSchedules) + (k === 0 ? studentCount % numSchedules : 0);
      totalStudentsInSchedules += scheduleStudentCount;
      schedules.push({
        id: `S${202300 + i}${k + 1}`,
        semester: '2023-2024秋季',
        teacher: courseTeachers.map(t => t.name).join(', '),
        weeks: `1-16周，周${['一', '三', '五'][k % 3]} ${['3-4', '7-8'][k % 2]}节`,
        class: `${department.replace('学院','')}21${classIndex}班`,
        max: scheduleStudentCount + 10,
        current: scheduleStudentCount
      });
    }

    // 生成成绩数据
    const gradesDetails = [];
    const allScores = [];
    const studentLastNames = ['王', '李', '张', '刘', '陈', '杨', '黄', '赵', '吴', '周'];
    const studentFirstNames = ['伟', '芳', '娜', '敏', '静', '磊', '洋', '艳', '勇', '杰'];

    schedules.forEach(schedule => {
      const students = [];
      for (let s = 0; s < schedule.current; s++) {
        const score = Math.floor(Math.random() * 61) + 40; // 40-100分
        allScores.push(score);
        students.push({
          id: `${schedule.class.replace('班','').slice(-4)}${s.toString().padStart(2, '0')}`,
          name: `${studentLastNames[Math.floor(Math.random() * studentLastNames.length)]}${studentFirstNames[Math.floor(Math.random() * studentFirstNames.length)]}`,
          score: score
        });
      }
      gradesDetails.push({
        className: schedule.class,
        studentCount: schedule.current,
        averageScore: (students.reduce((acc, cur) => acc + cur.score, 0) / students.length).toFixed(1),
        students: students
      });
    });

    const passCount = allScores.filter(s => s >= 60).length;
    const passRate = allScores.length > 0 ? ((passCount / allScores.length) * 100).toFixed(1) : '0.0';
    const failRate = allScores.length > 0 ? (100 - parseFloat(passRate)).toFixed(1) : '0.0';

    data.push({
      id: `C${20230000 + i}`,
      name: courseName,
      type: courseTypes[Math.floor(Math.random() * courseTypes.length)],
      credits: (Math.floor(Math.random() * 4) + 1).toString(),
      description: `这是《${courseName}》的课程简介。本课程旨在帮助学生掌握核心概念，培养解决实际问题的能力。内容涵盖...`,
      department: department,
      syllabus: {
        objective: '掌握本课程的核心理论和实践技能，能够分析和解决相关领域的复杂问题。',
        chapters: '第一章：导论\n第二章：核心概念\n第三章：高级主题\n第四章：项目实践',
        assessment: '考核方式：平时成绩30%（作业、出勤），期末考试70%。'
      },
      hours: (32 + Math.floor(Math.random() * 4) * 16).toString(),
      prerequisites: i > 5 ? [{ id: `C${20230000 + i - 5}`, name: courseNames[Math.floor(Math.random() * courseNames.length)] }] : [{id: 'N/A', name: '无'}],
      teachers: courseTeachers,
      studentCount: totalStudentsInSchedules,
      schedule: schedules,
      grades: { 
        passRate: `${passRate}%`, 
        failRate: `${failRate}%`,
        details: gradesDetails
      },
      gpa: (Math.random() * 1.5 + 2.5).toFixed(1)
    });
  }
  return data;
}

// 课程数据
const courseData = ref(JSON.parse(localStorage.getItem('courseData') || '[]'));
if (courseData.value.length === 0) {
  courseData.value = generateCourseData(50);
  localStorage.setItem('courseData', JSON.stringify(courseData.value));
}


// 筛选相关状态
const keyword = ref('')
const filters = reactive({
  type: '',       // 课程类别
  college: '',    // 开课学院
})

// 分页相关
const currentPage = ref(1);
const pageSize = ref(10);

// 过滤后的课程数据
const filteredCourseData = computed(() => {
  if (!courseData.value) return []
  
  let filtered = courseData.value;
  
  // 关键字搜索
  if (keyword.value) {
    const search = keyword.value.toLowerCase()
    filtered = filtered.filter(course => {
      const teacherMatch = course.teachers.some(t => t.name.toLowerCase().includes(search));
      return (course.id && course.id.toLowerCase().includes(search)) ||
             (course.name && course.name.toLowerCase().includes(search)) ||
             teacherMatch;
    })
  }
  
  // 应用其他筛选条件
  if (filters.type) {
    filtered = filtered.filter(course => course.type === filters.type)
  }
  
  if (filters.college) {
    filtered = filtered.filter(course => course.department === filters.college)
  }
  
  return filtered
})

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(filteredCourseData.value.length / pageSize.value);
});

// 计算当前页显示的数据
const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredCourseData.value.slice(start, end);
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

const collegeOptions = computed(() => {
  if (!courseData.value) return [];
  const departments = new Set(courseData.value.map(course => course.department));
  return Array.from(departments);
});

const courseStats = computed(() => {
  if (!courseData.value || courseData.value.length === 0) {
    return { totalCourses: 0, totalColleges: 0, totalTeachers: 0, averageCredits: 0 };
  }
  const totalCourses = courseData.value.length;
  const totalColleges = new Set(courseData.value.map(c => c.department)).size;
  const totalTeachers = new Set(courseData.value.flatMap(c => (c.teachers || []).map(t => t.id))).size;
  const totalCredits = courseData.value.reduce((sum, c) => sum + Number(c.credits), 0);
  const averageCredits = totalCredits / totalCourses;
  return { totalCourses, totalColleges, totalTeachers, averageCredits };
});

// 过滤课程数据 (空函数，因为计算属性已处理)
const filterCourses = () => {
  currentPage.value = 1;
}

// 重置筛选条件
const resetFilters = () => {
  keyword.value = ''
  Object.keys(filters).forEach(key => {
    filters[key] = ''
  })
  currentPage.value = 1;
}

// Modal 逻辑
const isModalVisible = ref(false);
const modalTitle = ref('');
const modalContent = ref(null);
const selectedClassForGrades = ref('');
const gradeCurrentPage = ref(1);
const gradePageSize = ref(15);

watch(selectedClassForGrades, () => {
  gradeCurrentPage.value = 1;
});

const showModal = (title, content) => {
  modalTitle.value = title;
  modalContent.value = content;
  if (title === '成绩管理' && content.details && content.details.length > 0) {
    selectedClassForGrades.value = content.details[0].className;
  }
  gradeCurrentPage.value = 1;
  isModalVisible.value = true;
};

const closeModal = () => {
  isModalVisible.value = false;
  modalTitle.value = '';
  modalContent.value = null;
  selectedClassForGrades.value = '';
  gradeCurrentPage.value = 1;
};

const selectedClassStudents = computed(() => {
  if (modalTitle.value !== '成绩管理' || !selectedClassForGrades.value || !modalContent.value.details) {
    return [];
  }
  const selectedDetail = modalContent.value.details.find(d => d.className === selectedClassForGrades.value);
  return selectedDetail ? selectedDetail.students : [];
});

const gradeTotalPages = computed(() => {
  return Math.ceil(selectedClassStudents.value.length / gradePageSize.value);
});

const paginatedGradeStudents = computed(() => {
  const start = (gradeCurrentPage.value - 1) * gradePageSize.value;
  const end = start + gradePageSize.value;
  return selectedClassStudents.value.slice(start, end);
});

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
.course-box {
  background-color: #4b9cff;
}
.college-box {
  background-color: #f978a6;
}
.major-box {
  background-color: #6dbc49;
}
.teacher-box {
  background-color: #f0a742;
}
.credit-box {
  background-color: #9254de;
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
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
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

.link-btn {
  background: none;
  border: none;
  color: #1677ff;
  cursor: pointer;
  padding: 0;
  font-size: 14px;
}
.link-btn:hover {
  text-decoration: underline;
}

/* Modal样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-content {
  background: #fff;
  border-radius: 8px;
  min-width: 400px;
  max-width: 800px;
  width: 60vw;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
  display: flex;
  flex-direction: column;
  max-height: 85vh;
  overflow: hidden;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
  padding: 20px 24px;
  flex-shrink: 0;
}
.modal-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}
.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #888;
}
.modal-body {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}
.modal-body pre {
  background: #f7f8fa;
  padding: 12px;
  border-radius: 4px;
  white-space: pre-wrap;
  word-wrap: break-word;
  font-family: 'Courier New', Courier, monospace;
}

.modal-body .detail-section {
  margin-bottom: 16px;
}
.modal-body .detail-section:last-child {
  margin-bottom: 0;
}
.modal-body .detail-title {
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
  font-size: 15px;
  border-bottom: 1px solid #eee;
  padding-bottom: 8px;
}
.modal-body .detail-content {
  color: #555;
  line-height: 1.7;
  white-space: pre-wrap;
  font-size: 14px;
}

.prerequisites-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.prerequisites-list li {
  background-color: #f7f8fa;
  padding: 10px 12px;
  border-radius: 4px;
  margin-bottom: 8px;
  font-size: 14px;
  color: #333;
  border: 1px solid #eee;
}
.prerequisites-list li:last-child {
  margin-bottom: 0;
}

.teacher-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.teacher-card {
  background-color: #f7f8fa;
  padding: 16px;
  border-radius: 4px;
  border: 1px solid #eee;
}
.teacher-card p {
  margin: 0 0 8px;
  color: #555;
  font-size: 14px;
}
.teacher-card p:last-child {
  margin-bottom: 0;
}
.teacher-card strong {
  color: #333;
  font-weight: 600;
  margin-right: 8px;
  min-width: 70px;
  display: inline-block;
}

.schedule-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.schedule-card {
  background-color: #f7f8fa;
  padding: 16px;
  border-radius: 4px;
  border: 1px solid #eee;
}
.schedule-card p {
  margin: 0 0 8px;
  color: #555;
  font-size: 14px;
}
.schedule-card p:last-child {
  margin-bottom: 0;
}
.schedule-card strong {
  color: #333;
  font-weight: 600;
  margin-right: 8px;
  min-width: 110px;
  display: inline-block;
}

.modal-body .detail-table {
  width: 100%;
  border-collapse: collapse;
}
.modal-body .detail-table th, .modal-body .detail-table td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid #eee;
  font-size: 14px;
}
.modal-body .detail-table th {
  background-color: #f7f8fa;
  font-weight: 500;
  color: #333;
}
.modal-body .detail-table tr:last-child td {
  border-bottom: none;
}
.modal-body .detail-table tr:hover {
  background-color: #f5f7fa;
}

.grade-summary {
  display: flex;
  gap: 24px;
  padding: 8px 12px;
  background-color: #f7f8fa;
  border-radius: 4px;
  margin-bottom: 20px;
  font-size: 15px;
}
.grade-summary strong {
  font-weight: 600;
}
.class-selector {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.class-selector label {
  font-size: 15px;
  color: #333;
}
.class-selector select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background-color: #fff;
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

.modal-pagination {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-top: 20px;
  gap: 12px;
}
.modal-pagination .page-btn {
  padding: 6px 12px;
}
</style> 