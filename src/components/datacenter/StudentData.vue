<template>
  <div class="data-page">
    <div class="page-header">
      <h1>数据中心 - 学生学籍数据</h1>
      <p>AI通过对学生学籍数据的智能化管理与深度分析，实现了从基础信息维护到个性化洞察、风险预警及管理决策支持的全面升级，显著提升了学校学籍管理的精准性、效率与价值。</p>
    </div>
    
    <!-- 数据统计卡片 -->
    <div class="stats-cards">
      <div class="stat-card">
        <div class="stat-icon student-box">
          <!-- 学生总数图标 - 用户组 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12ZM5.5 17.5C5.5 14.1863 8.18629 11.5 11.5 11.5H12.5C15.8137 11.5 18.5 14.1863 18.5 17.5V19C18.5 20.6569 17.1569 22 15.5 22H8.5C6.84315 22 5.5 20.6569 5.5 19V17.5Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">98,179</div>
          <div class="stat-label">学生总数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon male-box">
          <!-- 男生人数图标 - 男性图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M15.5 8.5C15.5 10.9853 13.4853 13 11 13C8.51472 13 6.5 10.9853 6.5 8.5C6.5 6.01472 8.51472 4 11 4C13.4853 4 15.5 6.01472 15.5 8.5ZM13.5 15H8.5C6.01472 15 4 17.0147 4 19.5V22H18V19.5C18 17.0147 15.9853 15 13.5 15ZM20.6293 5L22 6.37071L19.4199 8.95083L17.0492 6.58013L18.4199 5.20942L17.4142 4.20373L16.0434 5.57444L14.6727 4.20373L16.0434 2.83302L17.4142 4.20373L18.4199 3.19805L20 4.77813L20.6293 5Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">53,642</div>
          <div class="stat-label">男生人数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon female-box">
          <!-- 女生人数图标 - 女性图标 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M15.5 8.5C15.5 10.9853 13.4853 13 11 13C8.51472 13 6.5 10.9853 6.5 8.5C6.5 6.01472 8.51472 4 11 4C13.4853 4 15.5 6.01472 15.5 8.5ZM13.5 15H8.5C6.01472 15 4 17.0147 4 19.5V22H18V19.5C18 17.0147 15.9853 15 13.5 15ZM12.2094 18.9993L11 17.7899L9.79057 18.9993L9.5 19.2899L9.5 16.5H12.5L12.5 19.2899L12.2094 18.9993Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">44,537</div>
          <div class="stat-label">女生人数</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon graduate-box">
          <!-- 毕业生图标 - 毕业帽 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12 3L1 9L5 11.18V17.18L12 21L19 17.18V11.18L21 10.09V17H23V9L12 3ZM18.82 9L12 12.72L5.18 9L12 5.28L18.82 9ZM17 16.01L12 18.72L7 16.01V12.27L12 15L17 12.27V16.01Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">12,456</div>
          <div class="stat-label">本学期毕业</div>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon warning-box">
          <!-- 异常图标 - 警告 -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="white">
            <path d="M12 5.99L19.53 19H4.47L12 5.99ZM12 2L1 21H23L12 2ZM13 16H11V18H13V16ZM13 10H11V14H13V10Z"/>
          </svg>
        </div>
        <div class="stat-content">
          <div class="stat-value">243</div>
          <div class="stat-label">学籍异常</div>
        </div>
      </div>
    </div>
       
    <div class="data-content">
      <!-- 简化搜索区，只保留搜索框 -->
      <div class="search-area">
        <div class="search-box">
          <input 
            type="text" 
            v-model="keyword" 
            placeholder="搜索姓名、学号..." 
            @input="applyFilters"
          />
          <button class="search-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </div>
      
      <table class="data-table">
        <thead>
          <tr>
            <th>学号</th>
            <th>姓名</th>
            <th>年龄</th>
            <th>性别</th>
            <th>籍贯</th>
            <th>学籍状态</th>
            <th>个人联系方式</th>
            <th>家长联系方式</th>
            <th>家庭情况</th>
            <th>学习档案</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in paginatedData" :key="index">
            <td>{{ row.studentId }}</td>
            <td>{{ row.name }}</td>
            <td>{{ row.age }}</td>
            <td>{{ row.gender }}</td>
            <td>{{ getProvince(row.nativePlace) }}</td>
            <td>
              <span :class="['status-tag', getStatusClass(row.studentStatus)]">{{ row.studentStatus }}</span>
            </td>
            <td>{{ row.phone }}</td>
            <td>{{ row.parentPhone }}</td>
            <td>
              <button class="link-btn" @click="showFamilySituation(row)">查看</button>
            </td>
            <td>
              <button class="link-btn" @click="showStudyRecord(row)">查看</button>
            </td>
            <td>
              <button class="detail-btn" @click="showStudentDetails(row)">查看</button>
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
    
    <!-- 学习档案弹窗 -->
    <div class="modal-overlay" v-if="showStudyModal" @click="closeStudyModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>{{ selectedStudent ? `${selectedStudent.name} 的学习档案` : '学习档案' }}</h3>
          <button class="close-btn" @click="closeStudyModal">×</button>
        </div>
        <div class="modal-body">
          <div class="student-info-grid" v-if="selectedStudent">
            <div class="info-group">
              <div class="info-label">学院</div>
              <div class="info-value">{{ selectedStudent.college }}</div>
            </div>
            <div class="info-group">
              <div class="info-label">系别</div>
              <div class="info-value">{{ selectedStudent.department }}</div>
            </div>
            <div class="info-group">
              <div class="info-label">专业</div>
              <div class="info-value">{{ selectedStudent.major }}</div>
            </div>
            <div class="info-group">
              <div class="info-label">班级</div>
              <div class="info-value">{{ selectedStudent.className }}</div>
            </div>
            <div class="info-group">
              <div class="info-label">入学时间</div>
              <div class="info-value">{{ selectedStudent.enrollmentDate }}</div>
            </div>
            <div class="info-group">
              <div class="info-label">毕业时间</div>
              <div class="info-value">{{ selectedStudent.graduationDate || '未毕业' }}</div>
            </div>
          </div>
          
          <!-- 成绩选项卡 -->
          <div class="tabs-container">
            <div class="tabs-header">
              <div 
                v-for="(tab, idx) in ['成绩', '奖惩', '活动', '竞赛']" 
                :key="idx"
                :class="['tab-item', { active: activeTab === idx }]"
                @click="activeTab = idx"
              >
                {{ tab }}
              </div>
            </div>
            <div class="tabs-content">
              <!-- 成绩选项卡内容 -->
              <div v-if="activeTab === 0" class="tab-content">
                <table class="detail-table">
                  <thead>
                    <tr>
                      <th>学期</th>
                      <th>课程编号</th>
                      <th>课程名称</th>
                      <th>学分</th>
                      <th>成绩</th>
                      <th>绩点</th>
                      <th>修读方式</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(grade, idx) in studentGrades" :key="idx">
                      <td>{{ grade.semester }}</td>
                      <td>{{ grade.courseId }}</td>
                      <td>{{ grade.courseName }}</td>
                      <td>{{ grade.credit }}</td>
                      <td>{{ grade.score }}</td>
                      <td>{{ grade.gpa }}</td>
                      <td>{{ grade.type }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- 奖惩选项卡内容 -->
              <div v-else-if="activeTab === 1" class="tab-content">
                <table class="detail-table">
                  <thead>
                    <tr>
                      <th>日期</th>
                      <th>类型</th>
                      <th>名称</th>
                      <th>级别</th>
                      <th>说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(award, idx) in studentAwards" :key="idx">
                      <td>{{ award.date }}</td>
                      <td>{{ award.type }}</td>
                      <td>{{ award.name }}</td>
                      <td>{{ award.level }}</td>
                      <td>{{ award.description }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- 活动选项卡内容 -->
              <div v-else-if="activeTab === 2" class="tab-content">
                <table class="detail-table">
                  <thead>
                    <tr>
                      <th>日期</th>
                      <th>活动名称</th>
                      <th>角色</th>
                      <th>时长</th>
                      <th>评价</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(activity, idx) in studentActivities" :key="idx">
                      <td>{{ activity.date }}</td>
                      <td>{{ activity.name }}</td>
                      <td>{{ activity.role }}</td>
                      <td>{{ activity.hours }}小时</td>
                      <td>{{ activity.evaluation }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- 竞赛选项卡内容 -->
              <div v-else-if="activeTab === 3" class="tab-content">
                <table class="detail-table">
                  <thead>
                    <tr>
                      <th>日期</th>
                      <th>竞赛名称</th>
                      <th>获奖情况</th>
                      <th>级别</th>
                      <th>指导老师</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(competition, idx) in studentCompetitions" :key="idx">
                      <td>{{ competition.date }}</td>
                      <td>{{ competition.name }}</td>
                      <td>{{ competition.award }}</td>
                      <td>{{ competition.level }}</td>
                      <td>{{ competition.teacher }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 学生详情弹窗 -->
    <div class="modal-overlay" v-if="showDetailsModal" @click="closeDetailsModal">
      <div class="modal-content modal-lg" @click.stop>
        <div class="modal-header">
          <h3>{{ selectedStudent ? `${selectedStudent.name} 的详细资料` : '学生详细资料' }}</h3>
          <button class="close-btn" @click="closeDetailsModal">×</button>
        </div>
        <div class="modal-body">
          <div class="detail-section">
            <h4 class="section-title">基本信息</h4>
            <div class="info-grid">
              <div class="info-group">
                <div class="info-label">学号</div>
                <div class="info-value">{{ selectedStudent?.studentId }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">姓名</div>
                <div class="info-value">{{ selectedStudent?.name }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">性别</div>
                <div class="info-value">{{ selectedStudent?.gender }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">年龄</div>
                <div class="info-value">{{ selectedStudent?.age }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">出生日期</div>
                <div class="info-value">{{ selectedStudent?.birthdate }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">民族</div>
                <div class="info-value">{{ selectedStudent?.nationality }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">籍贯</div>
                <div class="info-value">{{ selectedStudent?.nativePlace }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">身份证号</div>
                <div class="info-value">{{ selectedStudent?.idNumber }}</div>
              </div>
            </div>
          </div>
          
          <div class="detail-section">
            <h4 class="section-title">联系方式</h4>
            <div class="info-grid">
              <div class="info-group">
                <div class="info-label">个人手机</div>
                <div class="info-value">{{ selectedStudent?.phone }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">邮箱</div>
                <div class="info-value">{{ selectedStudent?.email }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">家长姓名</div>
                <div class="info-value">{{ selectedStudent?.parentName }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">家长电话</div>
                <div class="info-value">{{ selectedStudent?.parentPhone }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">家庭住址</div>
                <div class="info-value">{{ selectedStudent?.homeAddress }}</div>
              </div>
            </div>
          </div>
          
          <div class="detail-section">
            <h4 class="section-title">学籍信息</h4>
            <div class="info-grid">
              <div class="info-group">
                <div class="info-label">学院</div>
                <div class="info-value">{{ selectedStudent?.college }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">系别</div>
                <div class="info-value">{{ selectedStudent?.department }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">专业</div>
                <div class="info-value">{{ selectedStudent?.major }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">班级</div>
                <div class="info-value">{{ selectedStudent?.className }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">学制</div>
                <div class="info-value">{{ selectedStudent?.schoolYear }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">入学时间</div>
                <div class="info-value">{{ selectedStudent?.enrollmentDate }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">毕业时间</div>
                <div class="info-value">{{ selectedStudent?.graduationDate || '未毕业' }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">状态</div>
                <div class="info-value">{{ selectedStudent?.status }}</div>
              </div>
            </div>
          </div>
          
          <div class="detail-section">
            <h4 class="section-title">家庭情况</h4>
            <div class="info-text">{{ selectedStudent?.familySituation }}</div>
          </div>
          
          <div class="detail-section">
            <h4 class="section-title">备注</h4>
            <div class="info-text">{{ selectedStudent?.remarks || '无' }}</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 家庭情况弹窗 -->
    <div class="modal-overlay" v-if="showFamilyModal" @click="closeFamilyModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>{{ selectedStudent ? `${selectedStudent.name} 的家庭情况` : '家庭情况' }}</h3>
          <button class="close-btn" @click="closeFamilyModal">×</button>
        </div>
        <div class="modal-body">
          <div class="detail-section" v-if="selectedStudent">
            <div class="info-grid">
              <div class="info-group">
                <div class="info-label">家长姓名</div>
                <div class="info-value">{{ selectedStudent.parentName }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">家长电话</div>
                <div class="info-value">{{ selectedStudent.parentPhone }}</div>
              </div>
              <div class="info-group">
                <div class="info-label">家庭住址</div>
                <div class="info-value">{{ selectedStudent.homeAddress }}</div>
              </div>
            </div>
            
            <h4 class="section-title">详细情况</h4>
            <div class="info-text">{{ selectedStudent.familySituation }}</div>
          </div>
        </div>
      </div>
    </div>
    
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'

// 将数组形式的学生数据转换为对象形式
const convertStudentData = (data) => {
  if (!data || data.length <= 1) return [];
  
  const header = data[0];
  const students = [];
  
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    // 创建学生对象
    const student = {
      studentId: row[0] || '',
      name: row[1] || '',
      gender: row[2] || '',
      birthdate: row[3] || '',
      age: calculateAge(row[3]) || '',
      nativePlace: row[4] || '',
      nationality: row[5] || '',
      politics: row[6] || '',
      grade: row[7] || '',
      college: row[8] || '',
      department: row[8] || '', // 系别默认使用学院
      major: row[9] || '',
      className: row[10] || '',
      enrollmentDate: row[11] || '',
      category: row[12] || '',
      schoolYear: row[13] || '',
      status: row[14] || '',
      graduationDate: row[15] || '',
      phone: generatePhone(),
      email: `${row[0]}@university.edu`,
      parentName: generateParentName(row[1]),
      parentPhone: generatePhone(),
      homeAddress: generateAddress(),
      familySituation: generateFamilySituation(),
      idNumber: generateIdNumber(),
      studentStatus: generateStudentStatus(), // 添加学籍状态
      remarks: ''
    };
    students.push(student);
  }
  
  return students;
};

// 计算年龄
const calculateAge = (birthdate) => {
  if (!birthdate) return '';
  try {
    const today = new Date();
    const birthDate = new Date(birthdate);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  } catch (e) {
    return '';
  }
};

// 生成随机手机号
const generatePhone = () => {
  return `1${Math.floor(Math.random() * 3) + 3}${Math.random().toString().substr(2, 9)}`;
};

// 生成随机家长姓名
const generateParentName = (studentName) => {
  if (!studentName) return '未知';
  const surnames = ['李', '张', '王', '刘', '陈', '杨', '黄', '周', '吴', '赵'];
  const lastName = studentName.charAt(0);
  return `${lastName}${Math.random() > 0.5 ? '父' : '母'}`;
};

// 生成随机地址
const generateAddress = () => {
  const provinces = ['北京市', '上海市', '广东省', '江苏省', '浙江省', '四川省', '湖北省', '湖南省', '河南省', '河北省'];
  const cities = ['市辖区', '天河区', '海淀区', '朝阳区', '浦东新区', '南山区', '武侯区', '西湖区', '江干区', '白云区'];
  const streets = ['中山路', '人民大道', '解放路', '建设路', '和平路', '育才路', '科技路', '大学路', '长安街', '天府大道'];
  
  const province = provinces[Math.floor(Math.random() * provinces.length)];
  const city = cities[Math.floor(Math.random() * cities.length)];
  const street = streets[Math.floor(Math.random() * streets.length)];
  const number = Math.floor(Math.random() * 200) + 1;
  
  return `${province}${city}${street}${number}号`;
};

// 生成随机身份证号
const generateIdNumber = () => {
  const prefix = `${Math.floor(Math.random() * 90) + 10}${Math.floor(Math.random() * 90) + 10}${Math.floor(Math.random() * 90) + 10}`;
  const middle = `19${Math.floor(Math.random() * 30) + 70}${Math.floor(Math.random() * 12) + 1}${Math.floor(Math.random() * 28) + 1}`;
  const suffix = `${Math.floor(Math.random() * 9000) + 1000}${Math.random() > 0.9 ? 'X' : Math.floor(Math.random() * 10)}`;
  return prefix + middle + suffix;
};

// 生成家庭情况
const generateFamilySituation = () => {
  const situations = [
    '家庭和睦，父母均有稳定工作',
    '父亲为公务员，母亲为教师，家庭条件良好',
    '单亲家庭，母亲独自抚养，家庭经济一般',
    '父母务农，家庭经济困难',
    '父母经商，家庭经济富裕',
    '父亲去世，母亲独自抚养，家庭经济困难',
    '父母均为企业职工，家庭经济一般',
    '父亲在外务工，母亲在家务农，家庭经济一般',
    '家庭经济困难，已申请助学金',
    '家庭经济条件良好，父母均为高知',
    '独生子女，父母关爱有加，家庭和睦'
  ];
  
  return situations[Math.floor(Math.random() * situations.length)];
};

// 生成学籍状态
const generateStudentStatus = () => {
  // 按照规定比例生成状态: 正常90%, 休学5%, 留校观察3%, 预警2%
  const rand = Math.random() * 100;
  if (rand < 90) {
    return '正常';
  } else if (rand < 95) {
    return '休学';
  } else if (rand < 98) {
    return '留校观察';
  } else {
    return '预警';
  }
};

// 根据状态获取对应的样式类
const getStatusClass = (status) => {
  switch (status) {
    case '正常':
      return 'status-normal';
    case '休学':
      return 'status-leave';
    case '留校观察':
      return 'status-observe';
    case '预警':
      return 'status-warning';
    default:
      return '';
  }
};

// 获取省份信息（从籍贯中提取省份）
const getProvince = (nativePlace) => {
  if (!nativePlace) return '';
  // 这些是常见的省级行政区
  const provinces = [
    '北京市', '天津市', '上海市', '重庆市', '河北省', '山西省', '辽宁省', '吉林省', 
    '黑龙江省', '江苏省', '浙江省', '安徽省', '福建省', '江西省', '山东省', '河南省', 
    '湖北省', '湖南省', '广东省', '海南省', '四川省', '贵州省', '云南省', '陕西省', 
    '甘肃省', '青海省', '台湾省', '内蒙古自治区', '广西壮族自治区', '西藏自治区', 
    '宁夏回族自治区', '新疆维吾尔自治区', '香港特别行政区', '澳门特别行政区'
  ];
  
  // 检查是否包含任何省级行政区
  for (const province of provinces) {
    if (nativePlace.includes(province)) {
      return province;
    }
  }
  
  // 如果没有找到，返回前两个字符（通常是省份简称）
  return nativePlace.substring(0, 2);
};

// 学生数据
const rawStudentData = ref(JSON.parse(localStorage.getItem('studentData') || '[]'));
const studentData = ref(convertStudentData(JSON.parse(localStorage.getItem('studentData') || '[]')));
const filteredData = ref([]);

// 分页相关
const currentPage = ref(1);
const pageSize = ref(10);

// 搜索相关
const keyword = ref('');

// 弹窗状态
const showStudyModal = ref(false);
const showDetailsModal = ref(false);
const showFamilyModal = ref(false); // 新增家庭情况弹窗状态
const selectedStudent = ref(null);
const activeTab = ref(0);

// 学习档案数据
const studentGrades = ref([]);
const studentAwards = ref([]);
const studentActivities = ref([]);
const studentCompetitions = ref([]);

// 应用筛选
const applyFilters = () => {
  if (studentData.value.length === 0) {
    filteredData.value = [];
    return;
  }
  
  let filtered = [...studentData.value];
  
  // 关键字搜索
  if (keyword.value) {
    const keywordLower = keyword.value.toLowerCase();
    filtered = filtered.filter(student => {
      return student.studentId.toString().toLowerCase().includes(keywordLower) || 
             student.name.toLowerCase().includes(keywordLower);
    });
  }
  
  filteredData.value = filtered;
  
  // 重置当前页为第1页
  currentPage.value = 1;
};

// 重置筛选条件
const resetFilters = () => {
  keyword.value = '';
  applyFilters();
};

// 计算总页数
const totalPages = computed(() => {
  const data = filteredData.value.length > 0 ? filteredData.value : studentData.value;
  if (data.length === 0) return 1;
  return Math.ceil(data.length / pageSize.value);
});

// 计算当前页显示的数据
const paginatedData = computed(() => {
  const data = filteredData.value.length > 0 ? filteredData.value : studentData.value;
  
  if (data.length === 0) return [];
  
  const start = (currentPage.value - 1) * pageSize.value;
  const end = Math.min(start + pageSize.value, data.length);
  
  return data.slice(start, end);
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

// 生成随机学习档案数据
const generateStudyData = (student) => {
  // 生成成绩数据
  const courses = [
    { id: 'CS101', name: '计算机科学导论', credit: 3 },
    { id: 'CS102', name: '程序设计基础', credit: 4 },
    { id: 'MA101', name: '高等数学', credit: 5 },
    { id: 'PH101', name: '大学物理', credit: 4 },
    { id: 'EN101', name: '大学英语', credit: 3 },
    { id: 'CS201', name: '数据结构', credit: 4 },
    { id: 'CS202', name: '数据库原理', credit: 4 },
    { id: 'CS203', name: '操作系统', credit: 4 },
    { id: 'CS204', name: '计算机网络', credit: 3 },
    { id: 'CS301', name: '软件工程', credit: 3 }
  ];
  
  const grades = [];
  for (let i = 1; i <= 4; i++) {
    for (let j = 1; j <= 2; j++) {
      for (let k = 0; k < 2 + Math.floor(Math.random() * 3); k++) {
        const course = courses[Math.floor(Math.random() * courses.length)];
        const score = Math.floor(Math.random() * 41) + 60;
        const gpa = ((score - 60) / 10 + 1).toFixed(1);
        
        grades.push({
          semester: `${i}-${j}`,
          courseId: course.id,
          courseName: course.name,
          credit: course.credit,
          score,
          gpa,
          type: Math.random() > 0.2 ? '必修' : '选修'
        });
      }
    }
  }
  studentGrades.value = grades;
  
  // 生成奖惩数据
  const awardTypes = ['奖励', '奖学金', '荣誉称号', '处分'];
  const awardNames = [
    '国家奖学金', '一等奖学金', '二等奖学金', '三等奖学金',
    '优秀学生干部', '优秀学生', '优秀毕业生',
    '违纪处分', '警告处分', '严重警告处分'
  ];
  const awardLevels = ['国家级', '省级', '校级', '院级', '班级'];
  
  const awards = [];
  for (let i = 0; i < Math.floor(Math.random() * 5) + 1; i++) {
    const type = awardTypes[Math.floor(Math.random() * awardTypes.length)];
    const name = awardNames[Math.floor(Math.random() * awardNames.length)];
    const level = type === '处分' ? '' : awardLevels[Math.floor(Math.random() * awardLevels.length)];
    
    awards.push({
      date: `202${Math.floor(Math.random() * 4)}-${Math.floor(Math.random() * 12) + 1}-${Math.floor(Math.random() * 28) + 1}`,
      type,
      name,
      level,
      description: type === '处分' ? '违反校规校纪' : '表现优秀'
    });
  }
  studentAwards.value = awards;
  
  // 生成活动数据
  const activityNames = [
    '迎新晚会', '校园歌手大赛', '志愿服务', '社区实践',
    '学术讲座', '体育比赛', '文艺汇演', '校园开放日',
    '新生辅导', '就业招聘会'
  ];
  const activityRoles = ['参与者', '组织者', '表演者', '志愿者', '负责人'];
  const activityEvaluations = ['优秀', '良好', '合格', '不合格'];
  
  const activities = [];
  for (let i = 0; i < Math.floor(Math.random() * 6) + 2; i++) {
    const name = activityNames[Math.floor(Math.random() * activityNames.length)];
    const role = activityRoles[Math.floor(Math.random() * activityRoles.length)];
    
    activities.push({
      date: `202${Math.floor(Math.random() * 4)}-${Math.floor(Math.random() * 12) + 1}-${Math.floor(Math.random() * 28) + 1}`,
      name,
      role,
      hours: Math.floor(Math.random() * 20) + 2,
      evaluation: activityEvaluations[Math.floor(Math.random() * activityEvaluations.length)]
    });
  }
  studentActivities.value = activities;
  
  // 生成竞赛数据
  const competitionNames = [
    '大学生创新创业大赛', '挑战杯大赛', '数学建模大赛',
    '程序设计大赛', '机器人大赛', '英语演讲比赛',
    '辩论赛', '篮球比赛', '足球比赛', '田径比赛'
  ];
  const competitionAwards = [
    '一等奖', '二等奖', '三等奖', '优秀奖', '最佳创意奖',
    '最佳设计奖', '最佳技术奖', '最佳表演奖', '未获奖'
  ];
  const teacherNames = [
    '张老师', '李老师', '王老师', '刘老师', '陈老师',
    '杨老师', '赵老师', '周老师', '吴老师', '郑老师'
  ];
  
  const competitions = [];
  for (let i = 0; i < Math.floor(Math.random() * 4); i++) {
    const name = competitionNames[Math.floor(Math.random() * competitionNames.length)];
    const award = competitionAwards[Math.floor(Math.random() * competitionAwards.length)];
    
    competitions.push({
      date: `202${Math.floor(Math.random() * 4)}-${Math.floor(Math.random() * 12) + 1}-${Math.floor(Math.random() * 28) + 1}`,
      name,
      award,
      level: awardLevels[Math.floor(Math.random() * awardLevels.length)],
      teacher: teacherNames[Math.floor(Math.random() * teacherNames.length)]
    });
  }
  studentCompetitions.value = competitions;
};

// 显示学习档案
const showStudyRecord = (student) => {
  selectedStudent.value = student;
  generateStudyData(student);
  activeTab.value = 0;
  showStudyModal.value = true;
};

// 关闭学习档案弹窗
const closeStudyModal = () => {
  showStudyModal.value = false;
  selectedStudent.value = null;
};

// 显示学生详情
const showStudentDetails = (student) => {
  selectedStudent.value = student;
  showDetailsModal.value = true;
};

// 关闭学生详情弹窗
const closeDetailsModal = () => {
  showDetailsModal.value = false;
  selectedStudent.value = null;
};

// 显示家庭情况详情
const showFamilySituation = (student) => {
  selectedStudent.value = student;
  showFamilyModal.value = true;
};

// 关闭家庭情况弹窗
const closeFamilyModal = () => {
  showFamilyModal.value = false;
  selectedStudent.value = null;
};

onMounted(() => {
  // 确保学生数据已转换为对象形式
  if (rawStudentData.value.length > 0 && studentData.value.length === 0) {
    studentData.value = convertStudentData(rawStudentData.value);
  }
});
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
/* 使用纯色方块替代图标 */
.student-box {
  background-color: #4890f7;
}
.male-box {
  background-color: #4890f7;
}
.female-box {
  background-color: #f978a6;
}
.graduate-box {
  background-color: #6dbc49;
}
.warning-box {
  background-color: #f0a742;
}

/* 图标大小样式 */
.stat-icon svg {
  width: 22px;
  height: 22px;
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

/* 表格样式 */
.data-table {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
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

/* 搜索区样式 */
.search-area {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  display: flex;
  justify-content: left;
}

.search-box {
  display: flex;
  margin-bottom: 16px;
  width: 400px; /* 限制搜索框宽度 */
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

.filter-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}

.toggle-advanced {
  background: #f7f7f7;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 6px 12px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

.reset-btn {
  background: #f7f7f7;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 6px 12px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

/* 高级筛选区样式 */
.advanced-filters {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}

.date-inputs {
  display: flex;
  align-items: center;
  gap: 8px;
}

.date-inputs input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.date-separator {
  color: #666;
}

/* 按钮样式 */
.link-btn {
  background: none;
  border: none;
  color: #1677ff;
  cursor: pointer;
  font-size: 14px;
  padding: 0;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.link-btn:hover {
  color: #4096ff;
}

.detail-btn {
  background: #1677ff;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

.detail-btn:hover {
  background: #4096ff;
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
  max-width: 800px;
  max-height: 90vh;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-content.modal-lg {
  max-width: 1000px;
}

.modal-header {
  padding: 16px 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f7f8fa;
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
  flex: 1;
}

/* 学生信息网格样式 */
.student-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}

.info-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-label {
  font-size: 13px;
  color: #666;
}

.info-value {
  font-size: 15px;
  color: #333;
  font-weight: 500;
}

.info-text {
  color: #333;
  line-height: 1.6;
  margin-top: 8px;
  white-space: pre-line;
}

/* 选项卡样式 */
.tabs-container {
  margin-top: 16px;
}

.tabs-header {
  display: flex;
  border-bottom: 1px solid #eee;
  margin-bottom: 16px;
  overflow-x: auto;
}

.tab-item {
  padding: 12px 24px;
  cursor: pointer;
  font-size: 15px;
  transition: all 0.2s;
  border-bottom: 2px solid transparent;
  white-space: nowrap;
}

.tab-item:hover {
  color: #1677ff;
}

.tab-item.active {
  color: #1677ff;
  border-bottom-color: #1677ff;
  font-weight: 500;
}

.tabs-content {
  min-height: 200px;
}

.tab-content {
  animation: fadeIn 0.3s;
}

/* 详情部分样式 */
.detail-section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 17px;
  color: #333;
  margin: 0 0 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #eee;
}

/* 详情表格样式 */
.detail-table {
  width: 100%;
  border-collapse: collapse;
}

.detail-table th, .detail-table td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid #eee;
  font-size: 14px;
}

.detail-table th {
  background-color: #f7f8fa;
  font-weight: 500;
  color: #333;
}

.detail-table tr:last-child td {
  border-bottom: none;
}

.detail-table tr:hover {
  background-color: #f5f7fa;
}

/* 动画 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 确保响应式布局 */
@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;
  }
  
  .filter-item {
    width: 100%;
  }
  
  .modal-content {
    width: 95%;
    max-height: 95vh;
  }
  
  .info-grid, .student-info-grid {
    grid-template-columns: 1fr;
  }
}

/* 学籍状态标签样式 */
.status-tag {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  display: inline-block;
}

.status-normal {
  background-color: #e6f7ff;
  color: #1890ff;
  border: 1px solid #91d5ff;
}

.status-leave {
  background-color: #fff7e6;
  color: #fa8c16;
  border: 1px solid #ffd591;
}

.status-observe {
  background-color: #f6ffed;
  color: #52c41a;
  border: 1px solid #b7eb8f;
}

.status-warning {
  background-color: #fff1f0;
  color: #f5222d;
  border: 1px solid #ffa39e;
}

/* 响应式调整 */
@media (max-width: 1200px) {
  .stats-cards {
    flex-wrap: wrap;
  }
  .stat-card {
    min-width: 140px;
    flex: 1 1 calc(50% - 16px);
  }
}
</style> 