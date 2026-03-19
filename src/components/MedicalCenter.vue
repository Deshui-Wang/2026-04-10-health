<template>
  <div class="medical-center">
    <!-- Part 1: Health Metrics Trend Chart -->
    <el-card class="box-card overview-section">
      <template #header>
        <span>群体心理与健康趋势</span>
      </template>
      <el-tabs v-model="activeTabName" @tab-click="handleTabClick">
        <el-tab-pane label="情绪气象" name="emotion">
          <div id="chart-emotion" class="chart"></div>
        </el-tab-pane>
        <el-tab-pane label="压力水平" name="stress">
          <div id="chart-stress" class="chart"></div>
        </el-tab-pane>
        <el-tab-pane label="肥胖指数" name="obesity">
          <div id="chart-obesity" class="chart"></div>
        </el-tab-pane>
        <el-tab-pane label="睡眠障碍" name="insomnia">
          <div id="chart-insomnia" class="chart"></div>
        </el-tab-pane>
        <el-tab-pane label="视力保护" name="vision">
          <div id="chart-vision" class="chart"></div>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- Part 2: Medical Report List -->
    <el-card class="box-card list-section">
      <template #header>
        <div class="card-header">
          <span>身心综合感测报告</span>
        </div>
      </template>
      <el-table :data="pagedTableData" style="width: 100%">
        <el-table-column prop="reportId" label="报告编号" width="100"></el-table-column>
        <el-table-column prop="studentId" label="学号"></el-table-column>
        <el-table-column prop="studentName" label="姓名" width="100"></el-table-column>
        <el-table-column label="心灵预警" width="120" align="center">
          <template #default="scope">
            <el-tag :type="getWarningType(scope.row.riskLevel)" effect="dark" round>
              {{ scope.row.riskLevel }} 风险
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="examDate" label="感测日期" width="130"></el-table-column>
        <el-table-column label="睡眠记录" width="120">
          <template #default="scope">
            <el-button type="text" size="small" @click="viewSleepLog(scope.row)" :disabled="!scope.row.hasSleepData">查看</el-button>
          </template>
        </el-table-column>
        <el-table-column label="运动记录" width="120">
          <template #default="scope">
            <el-button type="text" size="small" @click="viewExerciseLog(scope.row)" :disabled="!scope.row.hasExerciseData">查看</el-button>
          </template>
        </el-table-column>
        <el-table-column label="饮食日志" width="120">
          <template #default="scope">
            <el-button type="text" size="small" @click="viewDietLog(scope.row)" :disabled="!scope.row.hasDietData">查看</el-button>
          </template>
        </el-table-column>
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
          <p><strong>体检医生签名:</strong>_____王奎______</p>
          <p><strong>单位(医院/校医院):</strong>___心慈慈安体检中心_____</p>
          <p><strong>日期:</strong> {{ selectedReport.examDate }}</p>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- Sleep Log Detail Dialog -->
    <el-dialog v-model="sleepLogDialogVisible" :title="sleepLogTitle" width="70%">
      <div v-if="selectedSleepLog" class="sleep-log-content">
        <div class="sleep-summary">
          <div class="summary-item">
            <span class="summary-label">主观睡眠质量</span>
            <span class="summary-value emoji-rating">{{ selectedSleepLog.rating }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">平均睡眠时长</span>
            <span class="summary-value">{{ selectedSleepLog.avgSleep }}</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">平均入睡时间</span>
            <span class="summary-value">{{ selectedSleepLog.avgSleepTime }}</span>
          </div>
           <div class="summary-item">
            <span class="summary-label">结论</span>
            <span class="summary-value conclusion-tag">{{ selectedSleepLog.conclusion }}</span>
          </div>
        </div>
        
        <el-row :gutter="20">
          <el-col :span="14">
            <div class="chart-container-sleep">
              <h4>每日睡眠时长</h4>
              <div id="sleep-duration-chart" class="sleep-chart"></div>
            </div>
             <div class="chart-container-sleep">
              <h4>在床时间 vs 实际睡眠</h4>
              <div id="sleep-comparison-chart" class="sleep-chart"></div>
            </div>
          </el-col>
          <el-col :span="10">
            <div class="chart-container-sleep">
              <h4>平均睡眠阶段</h4>
              <div id="sleep-stages-chart" class="sleep-chart"></div>
            </div>
          </el-col>
        </el-row>

      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="sleepLogDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- Exercise Log Detail Dialog -->
    <el-dialog v-model="exerciseLogDialogVisible" :title="exerciseLogTitle" width="70%">
      <div v-if="selectedExerciseLog" class="exercise-log-content">
        <!-- Physiological Metrics -->
        <div class="metrics-summary">
          <div class="metric-item">
            <div class="metric-value">{{ selectedExerciseLog.metrics.heartRate }} <span class="metric-unit">bpm</span></div>
            <div class="metric-label">平均心率</div>
          </div>
          <div class="metric-item">
            <div class="metric-value">{{ selectedExerciseLog.metrics.bloodOxygen }} <span class="metric-unit">%</span></div>
            <div class="metric-label">血氧饱和度</div>
          </div>
          <div class="metric-item">
            <div class="metric-value">{{ selectedExerciseLog.metrics.calories }} <span class="metric-unit">kcal</span></div>
            <div class="metric-label">卡路里消耗</div>
          </div>
          <div class="metric-item">
            <div class="metric-value">{{ selectedExerciseLog.metrics.fatBurned }} <span class="metric-unit">g</span></div>
            <div class="metric-label">脂肪消耗</div>
          </div>
        </div>

        <el-row :gutter="30">
          <!-- Weekly Duration Chart -->
          <el-col :span="12">
            <div class="chart-container-exercise">
              <h4>本周运动时长</h4>
              <div id="exercise-duration-chart" class="exercise-chart"></div>
            </div>
          </el-col>
          <!-- Exercise Type Details -->
          <el-col :span="12">
            <div class="exercise-types">
              <h4>主要运动类型</h4>
              <div v-for="exercise in selectedExerciseLog.types" :key="exercise.name" class="exercise-type-card">
                <div class="exercise-header">
                  <span class="exercise-name">{{ exercise.name }}</span>
                  <span class="exercise-duration">{{ exercise.duration }} 分钟</span>
                </div>
                <div v-if="exercise.distance" class="exercise-details">
                  <span>距离: {{ exercise.distance }} 公里</span>
                  <span>配速: {{ exercise.pace }} /公里</span>
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="exerciseLogDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- Diet Log Detail Dialog -->
    <el-dialog v-model="dietLogDialogVisible" :title="dietLogTitle" width="80%">
      <div v-if="selectedDietLog" class="diet-log-content">
        <el-table :data="selectedDietLog.weekData" style="width: 100%" border>
          <el-table-column prop="day" label="星期" width="80" align="center"></el-table-column>
          <el-table-column label="早餐">
            <template #default="scope">
              <span v-for="item in scope.row.breakfast" :key="item" class="food-tag breakfast">{{ item }}</span>
            </template>
          </el-table-column>
          <el-table-column label="午餐">
            <template #default="scope">
              <span v-for="item in scope.row.lunch" :key="item" class="food-tag lunch">{{ item }}</span>
            </template>
          </el-table-column>
          <el-table-column label="晚餐">
            <template #default="scope">
              <span v-for="item in scope.row.dinner" :key="item" class="food-tag dinner">{{ item }}</span>
            </template>
          </el-table-column>
          <el-table-column label="夜宵">
            <template #default="scope">
              <span v-for="item in scope.row.supper" :key="item" class="food-tag supper">{{ item }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="calories" label="当日合计热量 (kcal)" width="180" align="center"></el-table-column>
        </el-table>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dietLogDialogVisible = false">关闭</el-button>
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

const techPalette = {
  emotion: '#FF4F6B', // 红色代表情绪关注
  stress: '#FFB627', // 黄色代表压力
  obesity: '#00A9FF',
  bloodPressure: '#8A4FFF',
  fattyLiver: '#FFB627',
  vision: '#FF4F6B',
};

const sleepPalette = {
    duration: '#3498DB',
    inBed: '#8A4FFF',
    actualSleep: '#00C3A9',
    stages: ['#9B59B6', '#3498DB', '#1ABC9C'], // Deep, Light, REM
};


// Part 1: Health Metrics Trend Chart
const activeTabName = ref('emotion');
const chartInstances = {};

const chartData = {
  emotion: { name: '情绪气象 (焦虑指数)', data: [45, 52, 48, 65, 80, 55, 42] },
  stress: { name: '压力水平', data: [70, 75, 72, 85, 90, 78, 65] },
  obesity: { name: '肥胖指数', data: [120, 132, 101, 134, 90, 230, 210] },
  insomnia: { name: '睡眠障碍得分', data: [30, 35, 40, 55, 60, 45, 38] },
  vision: { name: '视力保护', data: [80, 85, 88, 82, 90, 95, 92] }
};

const initChart = (tabName) => {
  const chartId = `chart-${tabName}`;
  if (chartInstances[chartId]) {
    chartInstances[chartId].dispose();
  }
  const chartDom = document.getElementById(chartId);
  if (chartDom) {
    const myChart = echarts.init(chartDom);
    chartInstances[chartId] = myChart;
    const dataInfo = chartData[tabName];
    const color = techPalette[tabName] || '#00A9FF';
    const option = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(0,0,0,0.7)',
        borderColor: '#333',
        textStyle: { color: '#fff' },
      },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', boundaryGap: false, data: ['一月', '二月', '三月', '四月', '五月', '六月', '七月'], axisLine: { lineStyle: { color: '#888' } }, axisLabel: { color: '#555' } },
      yAxis: { type: 'value', axisLine: { show: true, lineStyle: { color: '#888' } }, splitLine: { lineStyle: { color: '#eee' } }, axisLabel: { color: '#555' } },
      series: [{
        name: dataInfo.name,
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: {
            width: 3,
            color: color,
            shadowColor: 'rgba(0,0,0,0.3)',
            shadowBlur: 10,
            shadowOffsetY: 8
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
            offset: 0,
            color: echarts.color.lift(color, 0.5)
          }, {
            offset: 1,
            color: echarts.color.lift(color, -0.1)
          }])
        },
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

  const riskLevels = ['低', '中', '高'];
  for (let i = 1; i <= 50; i++) {
    data.push({
      reportId: `M${2023000 + i}`,
      studentId: `${202301000 + i}`,
      studentName: generateRandomName(),
      gender: i % 2 === 0 ? '女' : '男',
      age: 18 + (i % 5),
      riskLevel: riskLevels[Math.floor(Math.random() * 3)],
      examDate: `2023-10-${(i % 30) + 1}`,
      hasSleepData: Math.random() > 0.3,
      hasExerciseData: Math.random() > 0.3,
      hasDietData: Math.random() > 0.3,
    });
  }
  tableData.value = data;
};

const getWarningType = (level) => {
    if (level === '高') return 'danger';
    if (level === '中') return 'warning';
    return 'success';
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
const sleepLogDialogVisible = ref(false);
const selectedSleepLog = ref(null);
const exerciseLogDialogVisible = ref(false);
const selectedExerciseLog = ref(null);
const dietLogDialogVisible = ref(false);
const selectedDietLog = ref(null);
const sleepLogTitle = computed(() => selectedSleepLog.value ? `${selectedSleepLog.value.studentName} 的睡眠记录详情` : '睡眠记录详情');
const exerciseLogTitle = computed(() => selectedExerciseLog.value ? `${selectedExerciseLog.value.studentName} 的运动记录详情` : '运动记录详情');
const dietLogTitle = computed(() => selectedDietLog.value ? `${selectedDietLog.value.studentName} 的饮食日志` : '饮食日志');

const viewReport = (row) => {
  selectedReport.value = row;
  dialogVisible.value = true;
};

const viewSleepLog = (row) => {
  selectedSleepLog.value = { ...generateMockSleepData(), studentName: row.studentName };
  sleepLogDialogVisible.value = true;
  nextTick(() => {
    initSleepCharts();
  });
};

const viewExerciseLog = (row) => {
  selectedExerciseLog.value = { ...generateMockExerciseData(), studentName: row.studentName };
  exerciseLogDialogVisible.value = true;
  nextTick(() => {
    initExerciseCharts();
  });
};

const viewDietLog = (row) => {
  selectedDietLog.value = { ...generateMockDietData(), studentName: row.studentName };
  dietLogDialogVisible.value = true;
};

const downloadReport = () => {
  alert('处理下载报告逻辑...');
}

const printReport = () => {
  alert('处理打印报告逻辑...');
}

const generateMockSleepData = () => {
  const ratings = ['😩', '😕', '😐', '😊', '😁'];
  const conclusions = ['睡眠规律', '入睡太晚', '醒来太早', '睡眠时间短', '睡眠间断频繁'];
  const week = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  
  let totalSleep = 0;
  const sleepData = week.map(() => {
    let sleepHour = 22 + Math.random() * 4; // 22:00 to 02:00
    if (sleepHour >= 24) {
      sleepHour -= 24;
    }
    const wakeHour = 7 + Math.random() * 3; // 07:00 to 10:00

    let inBedDuration;
    if (sleepHour >= 22) {
      inBedDuration = (24 - sleepHour) + wakeHour;
    } else {
      inBedDuration = wakeHour - sleepHour;
    }
    
    const actualSleepDuration = inBedDuration - (Math.random() * 0.5 + 0.5); // 0.5 to 1 hour less
    totalSleep += actualSleepDuration;

    return {
      sleepTime: sleepHour,
      wakeTime: wakeHour,
      inBed: inBedDuration.toFixed(1),
      actualSleep: actualSleepDuration.toFixed(1),
    };
  });
  
  const avgSleepMinutes = (totalSleep / 7) * 60;
  const avgSleepHours = Math.floor(avgSleepMinutes / 60);
  const avgSleepRemainderMinutes = Math.round(avgSleepMinutes % 60);

  return {
    rating: ratings[Math.floor(Math.random() * ratings.length)],
    conclusion: conclusions[Math.floor(Math.random() * conclusions.length)],
    avgSleep: `${avgSleepHours}h ${avgSleepRemainderMinutes}m`,
    avgSleepTime: `23:15`,
    weekData: sleepData,
    stages: { deep: 20, light: 55, rem: 25 }
  };
};

const generateMockExerciseData = () => {
    const exerciseTypes = ['骑行', '步行', '跑步', '游泳', '网球', '羽毛球', '乒乓球'];
    const typesWithPace = ['骑行', '步行', '跑步', '游泳'];
    const week = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

    // 1. Generate weekly duration data
    const weeklyDuration = week.map(() => Math.floor(Math.random() * 90));

    // 2. Generate 1-3 random exercise types
    const selectedTypes = [];
    const numTypes = Math.floor(Math.random() * 3) + 1;
    const shuffledTypes = [...exerciseTypes].sort(() => 0.5 - Math.random());

    for (let i = 0; i < numTypes; i++) {
        const typeName = shuffledTypes[i];
        const typeData = {
            name: typeName,
            duration: Math.floor(Math.random() * 60) + 30, // 30-90 minutes
        };
        if (typesWithPace.includes(typeName)) {
            typeData.distance = (Math.random() * 10 + 2).toFixed(1); // 2-12 km
            typeData.pace = `${Math.floor(Math.random() * 3 + 4)}'${String(Math.floor(Math.random() * 60)).padStart(2, '0')}"`;
        }
        selectedTypes.push(typeData);
    }
    
    // 3. Generate physiological metrics
    const metrics = {
        heartRate: Math.floor(Math.random() * 40 + 100), // 100-140 bpm
        bloodOxygen: (Math.random() * (99 - 95) + 95).toFixed(1), // 95-99%
        calories: Math.floor(Math.random() * 300 + 200), // 200-500 kcal
        fatBurned: Math.floor(Math.random() * 20 + 10), // 10-30g
    };

    return {
        weeklyDuration,
        types: selectedTypes,
        metrics,
    };
};

const generateMockDietData = () => {
    const week = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
    const breakfastOpts = ['油条', '豆浆', '牛奶', '鸡蛋', '面包', '肉饼', '包子', '馄饨', '粥'];
    const lunchDinnerOpts = ['面条', '肉类炒菜', '蔬菜炒菜', '牛肉', '猪肉', '羊肉', '海鲜', '蛋类', '饺子', '米饭', '油炸食品', '沙拉', '酸奶'];
    const supperOpts = ['方便面', '麦当劳', '肯德基', '火腿肠', '零食', '膨化食品'];

    const getRandomItems = (options, min, max) => {
        const shuffled = [...options].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, Math.floor(Math.random() * (max - min + 1)) + min);
    };

    const weekData = week.map(day => ({
        day,
        breakfast: getRandomItems(breakfastOpts, 2, 3),
        lunch: getRandomItems(lunchDinnerOpts, 2, 3),
        dinner: getRandomItems(lunchDinnerOpts, 2, 3),
        supper: Math.random() > 0.6 ? getRandomItems(supperOpts, 1, 2) : [],
        calories: Math.floor(Math.random() * 800) + 1500, // 1500 - 2300 kcal
    }));

    return { weekData };
};

const initSleepCharts = () => {
    const durationChartDom = document.getElementById('sleep-duration-chart');
    const comparisonChartDom = document.getElementById('sleep-comparison-chart');
    const stagesChartDom = document.getElementById('sleep-stages-chart');

    if (durationChartDom && selectedSleepLog.value) {
        const myChart = echarts.init(durationChartDom);
        const weekData = selectedSleepLog.value.weekData;
        const chartData = weekData.map(d => ({
            ...d,
            displaySleep: d.sleepTime >= 12 ? d.sleepTime - 24 : d.sleepTime,
        }));
        const yAxisMin = -2;

        const option = {
            tooltip: {
                trigger: 'axis',
                formatter: (params) => {
                    const dayIndex = params[0].dataIndex;
                    const { sleepTime, wakeTime } = weekData[dayIndex];
                    const duration = sleepTime > wakeTime ? (24 - sleepTime) + wakeTime : wakeTime - sleepTime;
                    
                    const formatTime = (hour) => {
                        const h = Math.floor(hour);
                        const m = String(Math.round((hour % 1) * 60)).padStart(2, '0');
                        return `${h < 10 ? '0' : ''}${h}:${m}`;
                    };

                    return `
                        <b>${params[0].axisValue}</b><br/>
                        入睡: ${formatTime(sleepTime)}<br/>
                        醒来: ${formatTime(wakeTime)}<br/>
                        时长: ${Math.floor(duration)}h ${Math.round((duration % 1) * 60)}m
                    `;
                }
            },
            xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'] },
            yAxis: {
                type: 'value',
                min: yAxisMin,
                max: 10,
                axisLabel: {
                    formatter: (value) => {
                        const hour = Math.round(value);
                        return `${hour < 0 ? hour + 24 : hour}:00`;
                    }
                }
            },
            series: [
                {
                    name: '入睡时间',
                    type: 'bar',
                    stack: 'sleep',
                    itemStyle: { color: 'transparent' },
                    data: chartData.map(d => d.displaySleep - yAxisMin)
                },
                {
                    name: '睡眠时长',
                    type: 'bar',
                    stack: 'sleep',
                    itemStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: '#2980B9' },
                            { offset: 1, color: '#3498DB' }
                        ])
                    },
                    data: chartData.map(d => d.wakeTime - d.displaySleep)
                }
            ]
        };
        myChart.setOption(option);
    }
    
    if (comparisonChartDom && selectedSleepLog.value) {
        const myChart = echarts.init(comparisonChartDom);
        const data = selectedSleepLog.value.weekData;
        const option = {
            tooltip: { trigger: 'axis' },
            legend: { data: ['在床时间', '实际睡眠'], textStyle: { color: '#333' } },
            xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'], axisLine: { lineStyle: { color: '#888' } } },
            yAxis: { type: 'value', axisLabel: { formatter: '{value} h' }, splitLine: { lineStyle: { color: '#eee' } } },
            series: [
                {
                    name: '在床时间',
                    type: 'line',
                    smooth: true,
                    lineStyle: { color: sleepPalette.inBed, width: 3 },
                    areaStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: echarts.color.lift(sleepPalette.inBed, 0.5) }, { offset: 1, color: echarts.color.lift(sleepPalette.inBed, -0.1) }])
                    },
                    data: data.map(d => d.inBed)
                },
                {
                    name: '实际睡眠',
                    type: 'line',
                    smooth: true,
                    lineStyle: { color: sleepPalette.actualSleep, width: 3 },
                    areaStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: echarts.color.lift(sleepPalette.actualSleep, 0.5) }, { offset: 1, color: echarts.color.lift(sleepPalette.actualSleep, -0.1) }])
                    },
                    data: data.map(d => d.actualSleep)
                }
            ]
        };
        myChart.setOption(option);
    }

    if (stagesChartDom && selectedSleepLog.value) {
        const myChart = echarts.init(stagesChartDom);
        const data = selectedSleepLog.value.stages;
        const option = {
            tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
            legend: { orient: 'vertical', left: 'left', data: ['深睡眠', '浅睡眠', '快速眼动(REM)'] },
            color: sleepPalette.stages,
            graphic: {
                type: 'text',
                left: 'center',
                top: 'center',
                style: { text: '睡眠构成', fill: '#333', fontSize: 16, fontWeight: 'bold' }
            },
            series: [{
                type: 'pie',
                radius: ['50%', '70%'],
                center: ['50%', '50%'],
                roseType: 'area',
                itemStyle: {
                    borderRadius: 8,
                    shadowBlur: 20,
                    shadowColor: 'rgba(0, 0, 0, 0.2)'
                },
                label: { show: false },
                data: [
                    { value: data.deep, name: '深睡眠' },
                    { value: data.light, name: '浅睡眠' },
                    { value: data.rem, name: '快速眼动(REM)' }
                ]
            }]
        };
        myChart.setOption(option);
    }
};

const initExerciseCharts = () => {
    const chartDom = document.getElementById('exercise-duration-chart');
    if (chartDom && selectedExerciseLog.value) {
        const myChart = echarts.init(chartDom);
        const option = {
            tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
            xAxis: { type: 'category', data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'], axisLine: { lineStyle: { color: '#888' } } },
            yAxis: { type: 'value', name: '分钟', axisLabel: { color: '#555' }, splitLine: { lineStyle: { color: '#eee' } } },
            series: [{
                name: '运动时长',
                type: 'bar',
                data: selectedExerciseLog.value.weeklyDuration,
                itemStyle: {
                    borderRadius: [5, 5, 0, 0],
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: '#00C3A9' },
                        { offset: 1, color: '#00A9FF' }
                    ])
                },
                barWidth: '40%',
            }],
            grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        };
        myChart.setOption(option);
    }
};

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

/* Sleep Log Styles */
.sleep-log-content {
  padding: 10px;
}
.sleep-summary {
  display: flex;
  justify-content: space-around;
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
}
.summary-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.summary-label {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}
.summary-value {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}
.emoji-rating {
  font-size: 24px;
}
.conclusion-tag {
  background-color: #e6f7ff;
  color: #1890ff;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 14px;
}
.chart-container-sleep {
  margin-bottom: 20px;
}
.chart-container-sleep h4 {
  font-size: 16px;
  margin-bottom: 10px;
  text-align: center;
}
.sleep-chart {
  height: 250px;
}

/* Exercise Log Styles */
.exercise-log-content {
  padding: 10px;
}
.metrics-summary {
  display: flex;
  justify-content: space-around;
  text-align: center;
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 25px;
}
.metric-item {
  display: flex;
  flex-direction: column;
}
.metric-value {
  font-size: 24px;
  font-weight: bold;
  color: #00A9FF;
}
.metric-value .metric-unit {
  font-size: 14px;
  color: #666;
  margin-left: 4px;
}
.metric-label {
  font-size: 14px;
  color: #333;
  margin-top: 8px;
}
.chart-container-exercise, .exercise-types {
  padding: 15px;
  border: 1px solid #eee;
  border-radius: 8px;
  height: 320px;
}
.exercise-types h4, .chart-container-exercise h4 {
  text-align: center;
  margin-bottom: 20px;
  font-size: 16px;
}
.exercise-chart {
  height: 250px;
}
.exercise-type-card {
  background-color: #f4f8ff;
  border-left: 4px solid #00A9FF;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 4px;
}
.exercise-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.exercise-name {
  font-size: 16px;
  font-weight: bold;
}
.exercise-duration {
  font-size: 14px;
  color: #555;
}
.exercise-details {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  color: #777;
}

/* Diet Log Styles */
.diet-log-content .food-tag {
  display: inline-block;
  padding: 4px 10px;
  margin: 4px;
  border-radius: 12px;
  font-size: 13px;
  color: #333;
}
.food-tag.breakfast { background-color: rgba(255, 182, 39, 0.2); }
.food-tag.lunch { background-color: rgba(0, 195, 169, 0.2); }
.food-tag.dinner { background-color: rgba(138, 79, 255, 0.2); }
.food-tag.supper { background-color: rgba(255, 79, 107, 0.2); }
</style> 