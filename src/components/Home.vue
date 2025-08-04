<template>
  <div class="home-container">
    <!-- 第一行 -->
    <el-card class="box-card calendar-card">
      <template #header>
        <div class="card-header">
          <span>预约日历 & 今日坐诊</span>
        </div>
      </template>
      <div class="calendar-doctorday-wrapper">
        <div class="calendar-container">
          <el-calendar v-model="calendarDate" />
        </div>
        <el-divider direction="vertical" class="custom-divider" />
        <div class="doctor-on-duty">
          <h4>今日坐诊</h4>
          <img :src="doctorInfo.avatar" :alt="doctorInfo.name" class="doctor-avatar">
          <p class="doctor-name">{{ doctorInfo.name }}</p>
          <p class="doctor-title">{{ doctorInfo.title }}</p>
          <p class="doctor-intro">{{ doctorInfo.intro }}</p>
        </div>
      </div>
    </el-card>

    <el-card class="box-card laugh-card">
      <template #header>
        <div class="card-header">
          <span>今日大笑打卡</span>
        </div>
      </template>
      <div class="laugh-content">
        <p>{{ currentEmoji }}</p>
        <p :style="{ color: currentPhraseColor }">{{ currentPhrase }}</p>
      </div>
      <div class="photo-gallery">
        <img src="/pic/student01.png" alt="Laugh photo 1">
        <img src="/pic/student02.png" alt="Laugh photo 2">
        <img src="/pic/student03.png" alt="Laugh photo 3">
        <img src="/pic/student04.png" alt="Laugh photo 4">
        <img src="/pic/student05.png" alt="Laugh photo 5">
      </div>
    </el-card>

    <!-- 第二行 -->
    <el-card class="box-card rope-skipping-card">
      <template #header>
        <div class="card-header">
          <span>跳绳榜</span>
        </div>
      </template>
      <div class="ranking-list">
        <div v-for="user in ropeSkippingRankings" :key="user.id" class="user-item">
          <img :src="user.avatar" :alt="user.name" class="avatar">
          <span class="name">{{ user.name }}</span>
          <span class="data">{{ user.data }} 个/分钟</span>
        </div>
      </div>
      <el-divider />
    </el-card>

    <div class="other-rankings">
      <el-card v-for="ranking in otherRankings" :key="ranking.title" class="box-card ranking-card">
        <template #header>
          <div class="card-header">
            <span>{{ ranking.title }}</span>
          </div>
        </template>
        <div class="ranking-list-small">
          <div v-for="user in ranking.data" :key="user.id" class="user-item-small">
            <img :src="user.avatar" :alt="user.name" class="avatar-small">
            <span>{{ user.name }}</span>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { ElCalendar, ElCard, ElButton, ElDivider } from 'element-plus';

const calendarDate = ref(new Date());

// --- 新增：坐诊医生信息 ---
const doctorInfo = ref({
  name: '王建明',
  title: '高级健康管理师 | 心理咨询师',
  avatar: '/pic/doctor.png',
  intro: '擅长运动营养学、体重管理及常见心理问题疏导，为您提供科学、个性化的健康指导。'
});

// --- 为打卡模块准备动态内容 ---
const emojis = ['🤣', '😂', '😄', '😊', '😆', '😁', '😜'];
const phrases = [
  '今天，你笑了吗？',
  '保持微笑，活力满分！',
  '笑一笑，十年少。',
  '分享一个开心的瞬间吧！',
  '好心情，从大笑开始！',
  '又是元气满满的一天！'
];
const colors = ['#53af4d', '#2db7f5', '#ff9900', '#f56c6c', '#722ed1', '#eb2f96']; // 预设的颜色池

const currentEmoji = ref(emojis[0]);
const currentPhrase = ref(phrases[0]);
const currentPhraseColor = ref(colors[0]); // 新增：当前短语颜色的响应式变量
let textInterval = null;

const updateLaughCardText = () => {
  const randomEmojiIndex = Math.floor(Math.random() * emojis.length);
  const randomPhraseIndex = Math.floor(Math.random() * phrases.length);
  const randomColorIndex = Math.floor(Math.random() * colors.length); // 新增：随机颜色索引

  currentEmoji.value = emojis[randomEmojiIndex];
  currentPhrase.value = phrases[randomPhraseIndex];
  currentPhraseColor.value = colors[randomColorIndex]; // 新增：更新颜色
};

onMounted(() => {
  // 每3秒更新一次文本和颜色
  textInterval = setInterval(updateLaughCardText, 3000);
});

onUnmounted(() => {
  // 组件销毁时清除定时器
  if (textInterval) {
    clearInterval(textInterval);
  }
});
// --- 动态内容结束 ---


// 生成模拟头像
const generateAvatar = (id) => `https://placehold.co/60x60/a2e9a5/333333?text=${id}`;

// 跳绳榜数据
const ropeSkippingRankings = ref([
  { id: 1, name: '陈超越', data: 210, avatar: generateAvatar('C') },
  { id: 2, name: '王活力', data: 205, avatar: generateAvatar('W') },
  { id: 3, name: '李坚持', data: 198, avatar: generateAvatar('L') },
  { id: 4, name: '张飞跃', data: 195, avatar: generateAvatar('Z') },
  { id: 5, name: '赵轻松', data: 189, avatar: generateAvatar('Z') },
]);

// 活动通知
const notifications = ref([
  { id: 1, title: '春季跳绳挑战赛开始报名啦！' },
  { id: 2, title: '周末健康跑，不见不散' },
  { id: 3, title: '【通知】体育馆羽毛球场地本周维修' },
]);

// 其他排行榜数据
const otherRankings = ref([
  {
    title: '跑步榜🏃‍♀️',
    data: [
      { id: 1, name: '孙风速', avatar: generateAvatar('S') },
      { id: 2, name: '周耐力', avatar: generateAvatar('Z') },
      { id: 3, name: '吴飞毛腿', avatar: generateAvatar('W') },
    ]
  },
  {
    title: '骑行榜🚲',
    data: [
      { id: 1, name: '郑远方', avatar: generateAvatar('Z') },
      { id: 2, name: '冯如风', avatar: generateAvatar('F') },
      { id: 3, name: '朱链条', avatar: generateAvatar('Z') },
    ]
  },
  {
    title: '游泳榜🏊‍♀️',
    data: [
      { id: 1, name: '蒋破浪', avatar: generateAvatar('J') },
      { id: 2, name: '卫水花', avatar: generateAvatar('W') },
      { id: 3, name: '何自如', avatar: generateAvatar('H') },
    ]
  },
    {
    title: '球类榜🏀⚽️🏸🎾🏓🏐',
    data: [
      { id: 1, name: '钱掌控', avatar: generateAvatar('Q') },
      { id: 2, name: '沈精准', avatar: generateAvatar('S') },
      { id: 3, name: '韩旋风', avatar: generateAvatar('H') },
    ]
  }
]);

</script>

<style scoped>
.home-container {
  display: grid;
  grid-template-columns: 1fr 1fr; /* 改为两列等宽布局 */
  gap: 20px;
  padding: 20px;
  background-color: #fff; /* 整体浅色背景 */
  max-width: 1366px;
  width: 100%;
  margin:auto;
}

/* 移除了 left-section 和 right-section 的样式 */

.box-card {
  border: none;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.box-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: bold;
  color: #333;
  padding: 2px 10px 10px;
  padding-top: 10px;
  padding-bottom: 10px;
}

/* 日历卡片 */
· {
  display: flex;
  flex-direction: column;
}

.calendar-card :deep(.el-card__body) {
  flex-grow: 1;
  padding: 0;
  display: flex; /* 让内部wrapper也能flex */
  padding: 8px 12px;
}

.calendar-doctorday-wrapper {
  display: flex;
  width: 100%;
}

.calendar-container {
  flex: 2; /* 日历占2份 */
  min-width: 0;
    .el-button-group{
      display: flex;
      gap: 10px;
    }
}

.custom-divider {
  height: auto;
  margin: 0 20px;
}

.doctor-on-duty {
  flex: 1; /* 医生信息占1份 */
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background-color: #f5f9f4;
  border-radius: 0 0 12px 0; /* 右下角圆角 */
}

.doctor-on-duty h4 {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 15px;
}

.doctor-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 10px;
  border: 3px solid #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.doctor-name {
  font-size: 18px;
  font-weight: bold;
  margin: 10px 0 5px;
}

.doctor-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 15px;
}

.doctor-intro {
  font-size: 13px;
  color: #888;
  line-height: 1.6;
}


.calendar-card :deep(.el-calendar) {
  height: 100%;
}

.calendar-card :deep(.el-calendar__header) {
  border-bottom: none;
  padding: 12px 20px;
}
.calendar-card :deep(.el-calendar__body) {
  padding: 0 18px 12px;
}
.calendar-card :deep(.el-calendar-table .el-calendar-day) {
    /* 移除固定高度，让其自适应 */
    height: auto;
    padding: 8px 12px;
}


/* 打卡卡片 */
.laugh-card .laugh-content {
  text-align: center;
  padding: 20px 0;
}
.laugh-card .laugh-content p:first-child {
  font-size: 60px;
  margin: 0;
}
.laugh-card .laugh-content p:last-child {
  font-size: 16px;
  color: #666;
  margin-top: 10px;
  margin-bottom: 20px; /* 为照片库留出空间 */
}

/* 照片墙 */
.photo-gallery {
  display: flex;
  justify-content: center;
  gap: 15px;
  padding-bottom: 20px;
}

.photo-gallery img {
  width: 100px;
  height: 100px;
  border-radius: 10px;
  object-fit: cover;
  border: 2px solid #e1f3e6;
  animation: sway-and-scale 4s ease-in-out infinite; /* 应用动画 */
}

/* 为每张图片设置不同的动画延迟和时长，显得更自然 */
.photo-gallery img:nth-child(2) {
  animation-delay: -0.5s;
  animation-duration: 3.8s;
}
.photo-gallery img:nth-child(3) {
  animation-delay: -1.2s;
  animation-duration: 4.2s;
}
.photo-gallery img:nth-child(4) {
  animation-delay: -0.8s;
  animation-duration: 3.6s;
}
.photo-gallery img:nth-child(5) {
  animation-delay: -1.8s;
  animation-duration: 4.5s;
}


/* 定义晃动和缩放的动画 */
@keyframes sway-and-scale {
  0%, 100% {
    transform: rotate(-4deg) scale(0.95);
  }
  50% {
    transform: rotate(4deg) scale(1.05);
  }
}

/* 跳绳榜 */
.ranking-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 20px;
}
.user-item {
  display: flex;
  align-items: center;
  gap: 15px;
}
.avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}
.name {
  flex-grow: 1;
  font-size: 16px;
  font-weight: 500;
}
.data {
  font-size: 16px;
  font-weight: bold;
  color: #53af4d;
}

/* 活动通知 */
.activity-notifications h4 {
  font-size: 16px;
  padding: 20px;
}
.activity-notifications ul {
  list-style: none;
  padding-left: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 20px;
}
.activity-notifications li {
  color: #666;
  cursor: pointer;
  transition: color 0.2s;
}
.activity-notifications li:hover {
  color: #53af4d;
}

/* 其他排行榜 */
.other-rankings {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.ranking-list-small {
  display: flex;
  justify-content: space-around;
  padding: 10px 0;
  padding-bottom: 20px;
}

.user-item-small {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.avatar-small {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  object-fit: cover;
}
</style> 