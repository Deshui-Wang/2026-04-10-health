<template>
  <div class="assessment-management">
    <!-- Part 1: Group Trend Data Overview -->
    <el-card class="box-card overview-section">
      <template #header>
        <div class="holographic-header">
           <span>全息测评大厅 (Holographic Assessment)</span>
           <el-button type="warning" @click="startConversationalTest">开启隐性对话测评</el-button>
        </div>
      </template>
      <el-row :gutter="20" style="justify-content: space-evenly">
        <el-col :span="3" v-for="item in trendData" :key="item.name" class="trend-item">
          <div :id="item.id" class="chart"></div>
          <div class="trend-label">{{ item.name }}</div>
        </el-col>
      </el-row>
    </el-card>

    <!-- Part 2: Assessment Report List -->
    <el-card class="box-card list-section">
      <template #header>
        <div class="card-header">
           <span>身心感测动态档案 (一生一档)</span>
        </div>
      </template>
      <el-table :data="pagedTableData" style="width: 100%">
        <el-table-column prop="reportId" label="编号" width="100"></el-table-column>
        <el-table-column prop="studentId" label="学号"></el-table-column>
        <el-table-column prop="studentName" label="姓名" width="100"></el-table-column>
        <el-table-column label="心灵预警" width="120" align="center">
          <template #default="scope">
            <el-tag :type="getWarningType(scope.row.riskLevel)" effect="dark" round>
              {{ scope.row.riskLevel }} 风险
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="gender" label="性别" width="100"></el-table-column>
        <el-table-column prop="teacherName" label="评估教师" width="100"></el-table-column>
        <el-table-column prop="tool" label="评估工具" ></el-table-column>
        <el-table-column prop="mbti" label="MBTI" width="100"></el-table-column>
        <el-table-column prop="testDate" label="评估日期" width="130"></el-table-column>
        <el-table-column label="报告详情" width="120" fixed="right">
          <template #default="scope">
            <el-button type="primary" size="small" @click="viewReport(scope.row)">点击查看</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="[15, 30, 50]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="tableData.length">
      </el-pagination>
    </el-card>

    <!-- Report Detail Dialog -->
    <el-dialog v-model="dialogVisible" width="60%">
       <template #title>
        <div class="dialog-title-container">
          <span class="dialog-title">测评报告详情</span>
          <div class="dialog-actions">
            <el-button type="primary" size="small" @click="downloadReport">下载</el-button>
            <el-button type="success" size="small" @click="printReport">打印</el-button>
          </div>
        </div>
      </template>
      <div class="report-content" v-if="selectedReport" ref="reportContentRef">
        <div class="section">
          <h3>一、基本信息</h3>
          <p><strong>姓名：</strong>{{ selectedReport.studentName }}</p>
          <p><strong>性别：</strong>{{ selectedReport.gender }}</p>
          <p><strong>年龄：</strong>20</p>
          <p><strong>学号：</strong>{{ selectedReport.studentId }}</p>
          <p><strong>院系专业：</strong>心理学系</p>
          <p><strong>年级：</strong>大二</p>
          <p><strong>报告日期：</strong>{{ selectedReport.testDate }}</p>
          <p><strong>评估人：</strong>校心理健康教育中心 {{ selectedReport.teacherName }}</p>
        </div>
        <el-divider></el-divider>
        <div class="section">
          <h3>二、评估目的</h3>
          <p>该同学自述近期因学业压力及人际关系问题感到情绪波动，主动前来心理中心进行心理评估，旨在了解当前心理状态并寻求应对建议。</p>
        </div>
        <el-divider></el-divider>
        <div class="section">
          <h3>三、评估工具</h3>
          <ul>
            <li v-for="tool in selectedReport.tool.split('，')" :key="tool">{{ tool }}</li>
          </ul>
        </div>
        <el-divider></el-divider>
        <div class="section">
          <h3>四、评估结果分析</h3>
          <h4>1. 总体心理状况</h4>
          <p>该生的心理测评结果显示其在部分情绪维度存在轻度异常，尤其表现为焦虑与抑郁倾向。个体自评体验中，报告了持续性低落情绪与对未来的担忧。尚不构成临床诊断标准，但值得关注并进行心理支持。</p>
          <h4>2. 具体维度分析</h4>
          <p><strong>SCL-90：</strong></p>
          <ul>
            <li>躯体化：1.35（正常）</li>
            <li>强迫症状：1.89（略高）</li>
            <li>人际敏感：2.15（偏高）</li>
            <li>抑郁：2.40（轻度）</li>
            <li>焦虑：2.10（轻度）</li>
            <li>其他因子（敌对、恐怖、偏执等）：正常范围</li>
          </ul>
          <p><strong>SDS（抑郁自评量表）：</strong></p>
          <ul>
            <li>原始分：55</li>
            <li>评估：轻度抑郁倾向</li>
          </ul>
           <p><strong>SAS（焦虑自评量表）：</strong></p>
          <ul>
            <li>原始分：51</li>
            <li>评估：轻度焦虑倾向</li>
          </ul>
        </div>
        <el-divider></el-divider>
        <div class="section">
          <h3>五、人格与心理特质</h3>
          <p><strong>MBTI测试结果显示该生为INFP类型：</strong></p>
          <ul>
            <li>内向（I）：偏好独处，思考深入</li>
            <li>直觉（N）：重视可能性和象征意义</li>
            <li>情感（F）：感受细腻，重视他人情绪</li>
            <li>知觉（P）：灵活适应，缺乏计划性</li>
          </ul>
          <p>该人格类型具有理想主义、富有同情心、对情绪变化较敏感的特点，易受环境压力影响，面对冲突可能选择回避。</p>
        </div>
        <el-divider></el-divider>
        <div class="section">
          <h3>六、主要问题与关注点</h3>
          <ul>
            <li>学业压力感强烈，担心成绩下降影响未来发展</li>
            <li>自我要求较高，挫败感明显</li>
            <li>情绪时有波动，存在轻度焦虑与抑郁体验</li>
            <li>人际交往中略显敏感，担心被他人否定</li>
          </ul>
        </div>
        <el-divider></el-divider>
        <div class="section">
          <h3>七、建议与对策</h3>
          <ul>
            <li>建议建立每日生活规律，包括睡眠、运动及饮食</li>
            <li>可尝试情绪日记或正念冥想，提升自我觉察与调节能力</li>
            <li>鼓励逐步扩大社交圈，表达真实情感</li>
            <li>若情绪持续低落或影响学习生活，建议继续接受心理咨询</li>
            <li>推荐参加学校组织的“压力管理”团体辅导</li>
          </ul>
        </div>
        <el-divider></el-divider>
        <div class="section">
          <h3>八、评估结论</h3>
          <p>该同学当前心理状态总体稳定，但存在轻度情绪困扰，主要表现为焦虑与抑郁倾向。建议给予适度心理关注，并持续提供心理支持资源。</p>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import * as echarts from 'echarts';
import { ElMessage } from 'element-plus';

// Part 1: Group Trend Data Overview
const trendData = ref([
  { name: '躯体化', id: 'chart-soma', value: 7, total: 100 },
  { name: '强迫症', id: 'chart-ocd', value: 39, total: 100 },
  { name: '人际敏感', id: 'chart-interpersonal', value: 55, total: 100 },
  { name: '抑郁', id: 'chart-depression', value: 50, total: 100 },
  { name: '焦虑', id: 'chart-anxiety', value: 87, total: 100 },
  { name: '恐怖', id: 'chart-phobia', value: 4, total: 100 },
  { name: '伤害', id: 'chart-harm', value: 2, total: 100 },
]);

const initCharts = () => {
  trendData.value.forEach(item => {
    const chartDom = document.getElementById(item.id);
    if (chartDom) {
      const myChart = echarts.init(chartDom);
      const option = {
        tooltip: {
          formatter: '{a} <br/>{b} : {c}%'
        },
        series: [
          {
            name: 'Pressure',
            type: 'gauge',
            radius: '90%',
            progress: {
              show: true,
              width: 12,
              itemStyle: {
                color: '#58D68D'
              }
            },
            axisLine: {
              lineStyle: {
                width: 12
              }
            },
            axisTick: {
              show: false
            },
            splitLine: {
              show: false
            },
            axisLabel: {
              show: false
            },
            pointer: {
              show: false
            },
            title: {
              show: true,
              offsetCenter: [0, '20%'],
              fontSize: 12,
              color: '#999'
            },
            detail: {
              valueAnimation: true,
              offsetCenter: [0, '-15%'],
              fontSize: 20,
              fontWeight: 'bold',
              formatter: '{value}',
              color: '#333'
            },
            data: [
              {
                value: item.value,
                name: `已测 ${item.value}/${item.total}`
              }
            ]
          }
        ]
      };
      myChart.setOption(option);
    }
  });
};

// Part 2: Assessment Report List
const tableData = ref([]);
const currentPage = ref(1);
const pageSize = ref(15);

const generateMockData = () => {
  const data = [];
  const tools = ['SCL-90', 'SDS', 'SAS', 'EPQ'];
  const riskLevels = ['低', '中', '高'];
  const mbtiTypes = ['INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP', 'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP'];
  const lastNames = ['赵', '钱', '孙', '李', '周', '吴', '郑', '王', '冯', '陈', '褚', '卫', '蒋', '沈', '韩', '杨'];
  const firstNames = ['伟', '芳', '娜', '敏', '静', '丽', '强', '磊', '军', '洋', '勇', '杰', '秀英', '桂英'];
  
  const generateRandomName = () => {
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    return lastName + firstName;
  };

  const generateRandomTools = () => {
    const shuffled = [...tools].sort(() => 0.5 - Math.random());
    const count = Math.floor(Math.random() * tools.length) + 1;
    return shuffled.slice(0, count).join('，');
  };

  for (let i = 1; i <= 50; i++) {
    data.push({
      reportId: `R${2023000 + i}`,
      studentId: `${202301000 + i}`,
      studentName: generateRandomName(),
      gender: i % 2 === 0 ? '女' : '男',
      teacherName: generateRandomName(),
      tool: generateRandomTools(),
      riskLevel: riskLevels[Math.floor(Math.random() * 3)],
      mbti: mbtiTypes[i % mbtiTypes.length],
      testDate: `2023-10-${(i % 30) + 1}`,
    });
  }
  tableData.value = data;
};

const getWarningType = (level) => {
    if (level === '高') return 'danger';
    if (level === '中') return 'warning';
    return 'success';
}

const startConversationalTest = () => {
    ElMessage.success('正在为您启动 AI 对话式感测引擎 (匿名模式)...');
}

const pagedTableData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return tableData.value.slice(start, end);
});

const handleSizeChange = (val) => {
  pageSize.value = val;
};

const handleCurrentChange = (val) => {
  currentPage.value = val;
};

const dialogVisible = ref(false);
const selectedReport = ref(null);

const viewReport = (row) => {
  selectedReport.value = row;
  dialogVisible.value = true;
};

const downloadReport = () => {
  alert('处理下载报告逻辑...');
}

const printReport = () => {
  alert('处理打印报告逻辑...');
}

onMounted(() => {
  generateMockData();
  // Ensure DOM is ready before initializing charts
  setTimeout(initCharts, 0);
});
</script>

<style scoped>
.assessment-management {
  padding: 20px;
}
.box-card {
  margin-bottom: 20px;
}
.overview-section {
  text-align: center;
  color: #58d68d;
  font-size: 18px;
  font-weight: bold;
}
.holographic-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.trend-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.chart {
  width: 120px;
  height: 120px;
}
.trend-label {
  margin-top: 10px;
  font-size: 14px;
  color: #666;
}
.list-section .el-pagination {
  margin-top: 20px;
  text-align: right;
}
.dialog-title-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-right: 40px; /* 为关闭按钮留出空间 */
}

.dialog-title {
  font-size: 18px;
  font-weight: bold;
}

.report-content {
  padding: 20px;
}

.report-content .section {
  margin-bottom: 25px;
}
.report-content h3 {
  font-size: 18px;
  margin-bottom: 15px;
  border-left: 4px solid #409EFF;
  padding-left: 10px;
  font-weight: 600;
}
.report-content h4 {
  font-size: 16px;
  margin-bottom: 12px;
  font-weight: 600;
  color: #333;
}
.report-content p, .report-content li {
  line-height: 1.8;
  font-size: 14px;
  margin-bottom: 8px;
  color: #606266;
}
.report-content p strong {
    color: #303133;
}
.report-content ul {
  padding-left: 20px;
  list-style-type: disc;
}
.card-header{
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  color: #58d68d;
}
.el-button--primary{
  background-color: #58d68d;
  border-color: #58d68d;
}
.el-button--success{
  background-color: #58d68d;
  border-color: #58d68d;
}
.el-button:hover{
  background-color: #60EB9B;
  border-color: #60EB9B;
}
.el-button--small{
  font-size: 14px;
  padding: 5px 7px;
  size: 28px;
}

</style>
