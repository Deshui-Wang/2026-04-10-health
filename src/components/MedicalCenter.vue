<template>
  <div class="medical-center">
    <!-- Part 1: Health Metrics Trend Chart -->
    <el-card class="box-card overview-section">
      <template #header>
        <span>群体健康趋势</span>
      </template>
      <el-tabs v-model="activeTabName" @tab-click="handleTabClick">
        <el-tab-pane label="肥胖" name="obesity">
          <div id="chart-obesity" class="chart"></div>
        </el-tab-pane>
        <el-tab-pane label="体脂BMI" name="bmi">
          <div id="chart-bmi" class="chart"></div>
        </el-tab-pane>
        <el-tab-pane label="血压" name="bloodPressure">
          <div id="chart-bloodPressure" class="chart"></div>
        </el-tab-pane>
        <el-tab-pane label="脂肪肝" name="fattyLiver">
          <div id="chart-fattyLiver" class="chart"></div>
        </el-tab-pane>
        <el-tab-pane label="视力" name="vision">
          <div id="chart-vision" class="chart"></div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- Part 2: Medical Report List -->
    <el-card class="box-card list-section">
      <template #header>
        <div class="card-header">
          <span>体检报告</span>
        </div>
      </template>
      <el-table :data="pagedTableData" style="width: 100%">
        <el-table-column prop="reportId" label="报告编号" ></el-table-column>
        <el-table-column prop="studentId" label="学生学号" ></el-table-column>
        <el-table-column prop="studentName" label="学生姓名" ></el-table-column>
        <el-table-column prop="gender" label="性别" ></el-table-column>
        <el-table-column prop="age" label="年龄" ></el-table-column>
        <el-table-column prop="examDate" label="体检日期" ></el-table-column>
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
          <span class="dialog-title">体检报告详情</span>
          <div class="dialog-actions">
            <el-button type="primary" size="small" @click="downloadReport">下载</el-button>
            <el-button type="success" size="small" @click="printReport">打印</el-button>
          </div>
        </div>
      </template>
      <div class="report-content" v-if="selectedReport" ref="reportContentRef">
        <h2 class="report-title">大学生体检报告</h2>

        <div class="section">
          <h3>一、基本信息</h3>
          <el-descriptions :column="2" border class="info-table">
            <el-descriptions-item label="姓名">{{ selectedReport.studentName }}</el-descriptions-item>
            <el-descriptions-item label="性别">{{ selectedReport.gender }}</el-descriptions-item>
            <el-descriptions-item label="年龄">{{ selectedReport.age }}</el-descriptions-item>
            <el-descriptions-item label="学号">{{ selectedReport.studentId }}</el-descriptions-item>
            <el-descriptions-item label="院系">生物科学学院</el-descriptions-item>
            <el-descriptions-item label="专业">生物工程</el-descriptions-item>
            <el-descriptions-item label="体检日期" :span="2">{{ selectedReport.examDate }}</el-descriptions-item>
          </el-descriptions>
        </div>

        <div class="section">
          <h3>二、体格检查</h3>
          <el-table :data="physicalExamData" border style="width: 100%">
            <el-table-column prop="item" label="项目" />
            <el-table-column prop="result" label="结果" />
            <el-table-column prop="notes" label="参考值/备注" />
          </el-table>
        </div>

        <div class="section">
          <h3>三、实验室检查</h3>
          <el-table :data="labTestData" border style="width: 100%">
            <el-table-column prop="item" label="项目" />
            <el-table-column prop="result" label="结果" />
            <el-table-column prop="range" label="参考范围" />
          </el-table>
        </div>

        <div class="section">
          <h3>四、医生结论</h3>
          <p class="conclusion-text">体检结论：身体健康，无明显异常，适合学习和实习工作。</p>
        </div>

        <div class="section signature-section">
          <p><strong>体检医生签名:</strong>__________________</p>
          <p><strong>单位(医院/校医院):</strong>__________________</p>
          <p><strong>日期:</strong> {{ selectedReport.examDate }}</p>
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
import { ref, onMounted, computed, nextTick } from 'vue';
import * as echarts from 'echarts';

const physicalExamData = ref([
  { item: '身高', result: '175 cm', notes: '—' },
  { item: '体重', result: '65 kg', notes: '—' },
  { item: '体重指数(BMI)', result: '21.2', notes: '正常' },
  { item: '血压', result: '112/72 mmHg', notes: '正常范围: 90-140/60-90' },
  { item: '视力(左)', result: '1.0', notes: '矫正视力: 1.0' },
  { item: '视力(右)', result: '1.0', notes: '矫正视力: 1.0' },
  { item: '色觉检查', result: '正常', notes: '—' },
  { item: '听力', result: '正常', notes: '—' },
  { item: '心率', result: '72次/分钟', notes: '正常' },
  { item: '呼吸', result: '18次/分钟', notes: '正常' },
  { item: '体温', result: '36.5 °C', notes: '正常' },
]);

const labTestData = ref([
  { item: '血常规(WBC)', result: '6.2 x10⁹/L', range: '4.0-10.0' },
  { item: '血红蛋白(Hb)', result: '142 g/L', range: '男: 130-175; 女: 115-150' },
  { item: '尿常规', result: '正常', range: '—' },
  { item: '肝功能(ALT)', result: '18 U/L', range: '< 40' },
  { item: '肾功能(Cr)', result: '75 µmol/L', range: '男: 60-110; 女: 50-90' },
  { item: '乙肝五项', result: 'HBsAg(-)', range: '阴性, 正常' },
  { item: '胸透(X光)', result: '未见明显异常', range: '—' },
]);

// Part 1: Health Metrics Trend Chart
const activeTabName = ref('obesity');
const chartInstances = {};

const chartData = {
  obesity: { name: '肥胖', data: [120, 132, 101, 134, 90, 230, 210] },
  bmi: { name: '体脂BMI', data: [220, 182, 191, 234, 290, 330, 310] },
  bloodPressure: { name: '血压', data: [150, 232, 201, 154, 190, 330, 410] },
  fattyLiver: { name: '脂肪肝', data: [82, 93, 90, 94, 129, 133, 132] },
  vision: { name: '视力', data: [80, 85, 88, 82, 90, 95, 92] }
};

const initChart = (tabName) => {
  const chartId = `chart-${tabName}`;
  if (chartInstances[chartId]) {
    return;
  }
  const chartDom = document.getElementById(chartId);
  if (chartDom) {
    const myChart = echarts.init(chartDom);
    chartInstances[chartId] = myChart;
    const dataInfo = chartData[tabName];
    const option = {
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', boundaryGap: false, data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月'] },
      yAxis: { type: 'value' },
      series: [{
        name: dataInfo.name,
        type: 'line',
        smooth: true,
        areaStyle: {},
        data: dataInfo.data
      }]
    };
    myChart.setOption(option);
  }
};

const handleTabClick = (tab) => {
  nextTick(() => {
    initChart(tab.props.name);
  });
};

// Part 2: Medical Report List
const tableData = ref([]);
const currentPage = ref(1);
const pageSize = ref(15);

const generateMockData = () => {
  const data = [];
  const lastNames = ['赵', '钱', '孙', '李', '周', '吴', '郑', '王', '冯', '陈', '褚', '卫', '蒋', '沈', '韩', '杨'];
  const firstNames = ['伟', '芳', '娜', '敏', '静', '丽', '强', '磊', '军', '洋', '勇', '杰', '秀英', '桂英'];
  
  const generateRandomName = () => {
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    return lastName + firstName;
  };

  for (let i = 1; i <= 50; i++) {
    data.push({
      reportId: `M${2023000 + i}`,
      studentId: `${202301000 + i}`,
      studentName: generateRandomName(),
      gender: i % 2 === 0 ? '女' : '男',
      age: 18 + (i % 5),
      examDate: `2023-10-${(i % 30) + 1}`,
    });
  }
  tableData.value = data;
};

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
  nextTick(() => {
    initChart(activeTabName.value);
  });
});
</script>

<style scoped>
.medical-center {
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
.chart {
  width: 100%;
  height: 300px;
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

.report-title {
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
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
.info-table {
  margin-top: 15px;
}
.conclusion-text {
  padding: 10px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  background-color: #f9f9f9;
}
.signature-section {
  margin-top: 30px;
}
.signature-section p {
  margin-bottom: 10px;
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