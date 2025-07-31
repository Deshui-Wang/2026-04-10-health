<template>
  <div class="light-dashboard-container">
    <header class="dashboard-header-light">
      <p>AI系统智能化管理学生学业、成长和发展的全过程数据,支持精准画像和个性化指导服务,同时兼顾学校360°了解学生学业的同时也给与学生生活情绪关怀。</p>
    </header>

    <div class="dashboard-main-grid-light">
      <div class="card carousel">
        <swiper
          :modules="[Navigation, Pagination, Autoplay]"
          :slides-per-view="1"
          :space-between="30"
          navigation
          :pagination="{ clickable: true }"
          loop
          :autoplay="{
            delay: 3000,
            disableOnInteraction: false,
          }"
        >
          <swiper-slide v-for="slide in swiperSlides" :key="slide.img">
            <img :src="slide.img" :alt="slide.title" class="slide-image">
            <div class="slide-content">
              <h3>{{ slide.title }}</h3>
              <p>{{ slide.description }}</p>
            </div>
          </swiper-slide>
        </swiper>
      </div>
      <div class="card student-overview">
        <h2>当前在校学生概况</h2>
        <div class="overview-content">
          <div class="school-balance">
            <div class="balance-label">全校</div>
            <div class="balance-value">98,179</div>
          </div>
          <div class="overview-details">
            <div class="detail-item">
              <span>毕业</span>
              <strong>6187</strong>
            </div>
            <div class="detail-item">
              <span>新招</span>
              <strong>11046</strong>
            </div>
          </div>
        </div>
      </div>
      <div class="card employment-trends">
        <div class="trends-header">
            <h2>毕业生就业趋势</h2>
            <div class="year-selector">
                <button 
                    v-for="year in yearButtons" 
                    :key="year" 
                    class="year-btn"
                    :class="{ active: activeYear === year }"
                    @click="activeYear = year">
                    {{ year }}
                </button>
            </div>
        </div>
        <div ref="employmentChart" style="width: 100%; height: 300px;"></div>
      </div>
      <div class="card top-companies">
        <h2>名企校招TOP榜</h2>
        <ul class="company-list">
          <li v-for="company in topCompanies" :key="company.name" class="company-item">
            <img :src="company.logo" :alt="company.name" class="company-logo">
            <div class="company-info">
              <span class="company-name">{{ company.name }}</span>
              <span class="company-location">{{ company.location }}</span>
            </div>
            <span class="company-salary">{{ company.salary }}</span>
          </li>
        </ul>
      </div>
      <div class="card major-industry-matching">
        <h2>专业就业匹配</h2>
        <div ref="matchingChart" style="width: 100%; height: 260px;"></div>
      </div>
      <div class="card risk-warning">
        <h2>风险预警指数</h2>
        <div ref="riskChart" style="width: 100%; height: 200px;"></div>
        <div class="risk-tags">
            <span class="tag">网瘾</span>
            <span class="tag">网游</span>
            <span class="tag">社交弱</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const employmentChart = ref(null)
const matchingChart = ref(null)
const riskChart = ref(null)
const activeYear = ref('2025')
const yearButtons = ['2023', '2024', '2025', '2026预测']

const topCompanies = ref([
  { name: '腾讯 - 人工智能体验师', location: '深圳', salary: '18K', logo: '/pic/tengxun.png' },
  { name: '华为 - UI设计师', location: '北京', salary: '12K', logo: '/pic/hw.png' },
  { name: '京东 - 电商运营', location: '北京', salary: '15K', logo: '/pic/jd.png' }
]);

const swiperSlides = ref([
  { img: '/pic/banner1.png', title: '智能引导，助力成长', description: '基于学生数据，提供个性化的学业和职业发展建议。' },
  { img: '/pic/banner2.png', title: '全面覆盖，精准预警', description: '实时监控学业风险，及时发现并介入，保障学生顺利毕业。' },
  { img: '/pic/banner3.jpeg', title: '数据驱动，科学决策', description: '为教学管理提供数据支持，优化资源配置，提升教学质量。' }
]);

onMounted(() => {
  initEmploymentChart()
  initMatchingChart()
  initRiskChart()
});

function initRiskChart() {
    const chart = echarts.init(riskChart.value);
    const option = {
        series: [
            {
                type: 'gauge',
                center: ['50%', '60%'],
                startAngle: 200,
                endAngle: -20,
                min: 0,
                max: 10,
                splitNumber: 10,
                progress: {
                    show: true,
                    width: 18,
                    itemStyle: {
                        color: '#5856d6'
                    }
                },
                axisLine: {
                    lineStyle: {
                        width: 18,
                        color: [[1, '#f0f2f5']]
                    }
                },
                axisTick: { show: false },
                splitLine: { show: false },
                axisLabel: { show: false },
                pointer: { show: false },
                detail: {
                    valueAnimation: true,
                    fontSize: 30,
                    fontWeight: 'bold',
                    color: 'white',
                    backgroundColor: '#333',
                    borderRadius: 20,
                    padding: [6, 12],
                    offsetCenter: [0, '-15%']
                },
                data: [{
                    value: 6.7
                }]
            }
        ]
    };
    chart.setOption(option);
}

function initMatchingChart() {
    const chart = echarts.init(matchingChart.value);
    const option = {
        series: {
            type: 'sankey',
            layout: 'none',
            emphasis: {
                focus: 'adjacency'
            },
            nodeAlign: 'right',
            data: [
                { name: '设计\n艺术设计', itemStyle: { color: '#ff7eb9' } },
                { name: '新媒体运营', itemStyle: { color: '#ff7eb9' } },
                { name: '财经\n商贸', itemStyle: { color: '#7e7eff' } },
                { name: '国际贸易', itemStyle: { color: '#7e7eff' } },
                { name: '电子商务', itemStyle: { color: '#7e7eff' } },
                
                { name: '主播网红', itemStyle: { color: '#5ac8fa' } },
                { name: 'MCN公司', itemStyle: { color: '#5ac8fa' } },
                { name: '电商运营', itemStyle: { color: '#5856d6' } },
                { name: '电商公司', itemStyle: { color: '#5856d6' } },
                { name: 'UI设计', itemStyle: { color: '#ff9500' } },
                { name: '广告公司', itemStyle: { color: '#ff9500' } }
            ],
            links: [
                { source: '设计\n艺术设计', target: '主播网红', value: 8 },
                { source: '设计\n艺术设计', target: 'UI设计', value: 10 },
                { source: '新媒体运营', target: 'MCN公司', value: 12 },
                { source: '财经\n商贸', target: '电商运营', value: 15 },
                { source: '国际贸易', target: '电商公司', value: 9 },
                { source: '电子商务', target: '电商公司', value: 20 },
            ],
            lineStyle: {
                color: 'gradient',
                curveness: 0.5,
                opacity: 0.5
            },
            label: {
                color: '#333',
                fontSize: 12,
            },
            itemStyle: {
                borderWidth: 0,
            },
        }
    };
    chart.setOption(option);
}

function initEmploymentChart() {
  const chart = echarts.init(employmentChart.value);
  const option = {
    tooltip: {
      trigger: 'axis',
      formatter: (params) => {
        const item = params[0];
        return `<strong>${item.name}</strong><br/>平均薪资: ¥${item.value.toLocaleString()}`;
      }
    },
    xAxis: {
      type: 'category',
      data: ['财务', '金融', '人工智能', '设计', '计算机', '商务'],
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: '#666' }
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        formatter: '¥ {value}k',
        color: '#666'
      },
      splitLine: {
        lineStyle: {
          color: '#e0e6f1'
        }
      }
    },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    series: [
      {
        name: '就业趋势',
        type: 'line',
        smooth: true,
        data: [8, 10, 18, 12, 15, 9],
        showSymbol: false,
        lineStyle: {
          color: '#34c759',
          width: 3
        },
        areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                offset: 0,
                color: 'rgba(52, 199, 89, 0.3)'
            }, {
                offset: 1,
                color: 'rgba(52, 199, 89, 0)'
            }])
        },
        markPoint: {
          data: [
            { 
              name: '最高点',
              type: 'max',
              itemStyle: { color: '#34c759' },
              label: {
                show: true,
                position: 'top',
                formatter: '就业后平均薪资2万;\n目前求职中占比37%',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                padding: [8, 12],
                borderRadius: 6,
                color: '#333',
                borderColor: '#e0e6f1',
                borderWidth: 1
              }
            }
          ],
          symbol: 'circle',
          symbolSize: 10,
        }
      }
    ]
  };
  chart.setOption(option);
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap');

.light-dashboard-container {
  background-color: #f7f8fa;
  color: #333;
  min-height: 100vh;
  padding: 24px;
  font-family: 'Poppins', sans-serif;
  margin: auto;
  width: 100vw;
  max-width: 1440px;
}

.dashboard-header-light p {
  font-size: 1rem;
  color: #555;
  margin: 20px auto;
  text-align: center;
}

.dashboard-main-grid-light {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto auto auto;
  gap: 24px;
  grid-template-areas:
    "carousel carousel carousel"
    "overview trends trends"
    "top-companies matching risk";
  padding: 0 48px;
}

.card {
  background: #fff;
  border: 1px solid #e0e6f1;
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.08);
}

.carousel {
  grid-area: carousel;
  padding: 0;
  border: none;
  box-shadow: none;
  background: transparent;
}

.slide-image {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 12px;
}

.slide-content {
  position: absolute;
  bottom: 20px;
  left: 20px;
  color: white;
  background-color: rgba(0, 0, 0, 0.5);
  padding: 10px 15px;
  border-radius: 8px;
}

.card h2 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
}

.student-overview {
  grid-area: overview;
}

.overview-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.school-balance {
  background: linear-gradient(135deg, #dff5e3, #fcfcfc);
  border-radius: 12px;
  padding: 20px;
  text-align: left;
  color: white;
  height: 250px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.balance-label {
  font-size: 14px;
  gap: 10px;
  color: #000;
}

.balance-value {
  font-size: 48px;
  font-weight: bold;
  line-height: 2;
  color: #000;
}

.overview-details {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  gap: 16px;
}

.detail-item {
  background-color: #fff0e640;
  border-radius: 8px;
  padding: 10px 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-grow: 1;
}

.detail-item span {
  font-size: 14px;
  color: #333;
}

.detail-item strong {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}

.employment-trends {
  grid-area: trends;
}

.trends-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
}

.year-selector {
    background-color: #f0f2f5;
    border-radius: 8px;
    display: flex;
    padding: 4px;
}

.year-btn {
    background-color: transparent;
    border: none;
    color: #666;
    padding: 6px 12px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
    transition: background-color 0.3s, color 0.3s;
}

.year-btn.active {
    background-color: #5856d6;
    color: white;
    font-weight: bold;
}

.top-companies {
  grid-area: top-companies;
}

.company-list {
  list-style: none;
  padding: 0;
  margin: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  /* justify-content: space-around; */
  gap: 15px;
}

.company-item {
  display: flex;
  align-items: center;
  background-color: #f7f8fa;
  padding: 12px;
  border-radius: 10px;
}

.company-logo {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  margin-right: 15px;
  object-fit: contain;
}

.company-info {
  flex-grow: 1;
}

.company-name {
  display: block;
  color: #333;
  font-weight: 500;
  font-size: 14px;
}

.company-location {
  font-size: 12px;
  color: #666;
}

.company-salary {
  font-weight: bold;
  color: #ff9500;
  font-size: 16px;
}

.major-industry-matching {
  grid-area: matching;
}

.risk-warning {
  grid-area: risk;
  text-align: center;
}

.risk-tags {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: -20px;
}

.tag {
    background-color: #333;
    border-radius: 6px;
    padding: 6px 12px;
    font-size: 14px;
    color: white;
}
</style> 