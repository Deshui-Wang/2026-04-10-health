<template>
  <div class="student-dashboard">
    <!-- "记录" tab content -->
    <div v-show="activeTab === 'record'">
      <div class="header">
        <h1 class="title">你若安好，便是晴天</h1>
        <p class="subtitle">记录你的每一天，保持健康活力</p>
      </div>

      <!-- 通知模块 -->
      <div class="card notification-card">
        <h2><el-icon><bell-filled /></el-icon> 通知</h2>
        <ul>
          <li v-for="task in tasks" :key="task.id" @click="handleTaskClick(task)" :class="{completed: task.completed}">
            <el-icon><circle-check-filled v-if="task.completed" /><circle-close-filled v-else /></el-icon>
            <span>{{ task.text }}</span>
            <el-tag :type="task.completed ? 'success' : 'warning'" round>{{ task.completed ? '已完成' : '待处理' }}</el-tag>
          </li>
        </ul>
      </div>

      <!-- 运动记录 -->
      <div class="card exercise-card">
         <h2><el-icon><stopwatch /></el-icon> 运动记录</h2>
        <div v-if="!isExercising">
          <el-select v-model="currentExercise" placeholder="选择运动类型" style="width: 100%; margin-bottom: 10px;">
            <el-option v-for="type in exerciseTypes" :key="type" :label="type" :value="type"></el-option>
          </el-select>
          <el-button class="gradient-button" type="primary" @click="startExercise" style="width: 100%;">开始运动</el-button>
        </div>
        <div v-else class="exercise-tracker">
          <p class="exercise-type">正在进行：<strong>{{ currentExercise }}</strong></p>
          <div class="timer">{{ exerciseDuration }}s</div>
          <el-button class="gradient-button" type="danger" @click="stopExercise" style="width: 100%; margin-bottom: 10px;">结束运动</el-button>
          <el-button class="gradient-button-success" @click="uploadExerciseData" style="width: 100%;">上传数据</el-button>
        </div>
      </div>

      <!-- 饮食记录 -->
      <div class="card diet-card">
        <h2><el-icon><fork-spoon /></el-icon> 饮食记录</h2>
        <el-select v-model="currentMeal" placeholder="选择餐次" style="width: 100%; margin-bottom: 10px;">
          <el-option v-for="meal in mealTypes" :key="meal" :label="meal" :value="meal"></el-option>
        </el-select>
        <el-input v-model="foodItem" placeholder="今天吃了什么好吃的？" style="margin-bottom: 10px;"></el-input>
        <el-button class="gradient-button" @click="addFood" style="width: 100%;">记录美食</el-button>
        <ul class="food-log">
          <li v-for="(item, index) in foodLog" :key="index">
            <span class="meal-type">{{ item.meal }}:</span> {{ item.food }}
          </li>
        </ul>
      </div>

      <!-- 睡眠记录 -->
      <div class="card sleep-card">
        <h2><el-icon><mostly-cloudy /></el-icon> 睡眠记录</h2>
        <div v-if="!isSleeping">
          <el-button class="gradient-button-dark" @click="startSleep" style="width: 100%;">开始睡觉</el-button>
        </div>
        <div v-else class="sleeping-container">
          <p>晚安，祝你有个好梦...</p>
          <el-button class="gradient-button-light" @click="stopSleep" style="width: 100%;">我睡醒了</el-button>
        </div>
        <div v-if="sleepRecord.duration" class="sleep-summary">
          <p><strong>睡眠时长:</strong> {{ sleepRecord.duration }}</p>
          <p><strong>睡眠质量:</strong> <span class="quality-emoji">{{ sleepRecord.quality }}</span></p>
        </div>
      </div>
    </div>
    
    <!-- "拍笑脸" tab content -->
    <div v-if="activeTab === 'smiley'" class="smiley-view">
      <div class="card smiley-card">
        <h2><el-icon><camera-filled /></el-icon> 拍个笑脸</h2>
        <p class="subtitle">用最灿烂的笑容，记录此刻的美好！</p>
        <img v-if="smileyPhoto" :src="smileyPhoto" alt="Smiley Face Preview" class="smiley-preview" />
        <el-button class="gradient-button" @click="takePhoto" style="width: 100%; margin-top: 15px;">
          <el-icon style="margin-right: 5px;"><camera /></el-icon>
          启动摄像头
        </el-button>
        <el-button class="gradient-button-light" @click="uploadPhoto" style="width: 100%; margin-top: 10px;">从相册选择</el-button>
        <input type="file" ref="cameraInput" accept="image/*" capture="user" style="display: none;" @change="onPhotoTaken">
        <input type="file" ref="uploadInput" accept="image/*" style="display: none;" @change="onPhotoTaken">
      </div>
    </div>

    <!-- "我的" tab content -->
    <div v-if="activeTab === 'profile'" class="profile-view">
       <div class="profile-header">
        <el-avatar :size="100" :src="profile.avatar" class="profile-avatar"/>
        <h2 class="profile-name">{{ profile.name }}</h2>
        <p class="profile-bio">热爱可抵岁月漫长 ✨</p>
      </div>
      <div class="card profile-details">
         <el-descriptions :column="1" border class="tech-descriptions">
            <el-descriptions-item label-class-name="my-label" label="院系">{{ profile.department }}</el-descriptions-item>
            <el-descriptions-item label-class-name="my-label" label="班级">{{ profile.class }}</el-descriptions-item>
            <el-descriptions-item label-class-name="my-label" label="生日">{{ profile.birthday }}</el-descriptions-item>
            <el-descriptions-item label-class-name="my-label" label="家乡">{{ profile.hometown }}</el-descriptions-item>
            <el-descriptions-item label-class-name="my-label" label="星座">{{ profile.zodiac }}</el-descriptions-item>
            <el-descriptions-item label-class-name="my-label" label="MBTI">{{ profile.mbti }}</el-descriptions-item>
            <el-descriptions-item label-class-name="my-label" label="身高">{{ profile.height }}</el-descriptions-item>
            <el-descriptions-item label-class-name="my-label" label="体重">{{ profile.weight }}</el-descriptions-item>
            <el-descriptions-item label-class-name="my-label" label="体脂">{{ profile.bodyFat }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </div>

    <el-dialog title="今天睡得怎么样？" v-model="showSleepQualityModal" width="80%" center>
      <div class="quality-options">
        <span v-for="q in sleepQualities" :key="q" @click="setSleepQuality(q)" class="emoji">{{ q }}</span>
      </div>
    </el-dialog>

    <!-- Bottom Navigation -->
    <div class="bottom-nav">
      <div class="nav-item" :class="{active: activeTab === 'record'}" @click="activeTab = 'record'">
        <el-icon><Document /></el-icon>
        <span>记录</span>
      </div>
      <div class="nav-item" :class="{active: activeTab === 'smiley'}" @click="activeTab = 'smiley'">
        <div class="special-button">
          <el-icon><CameraFilled /></el-icon>
        </div>
        <span>拍笑脸</span>
      </div>
      <div class="nav-item" :class="{active: activeTab === 'profile'}" @click="activeTab = 'profile'">
        <el-icon><User /></el-icon>
        <span>我的</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue';
import { ElMessage, ElTag, ElSelect, ElOption, ElButton, ElInput, ElDialog, ElIcon, ElAvatar, ElDescriptions, ElDescriptionsItem } from 'element-plus';
import { BellFilled, CircleCheckFilled, CircleCloseFilled, Stopwatch, ForkSpoon, MostlyCloudy, Document, Camera, User, CameraFilled } from '@element-plus/icons-vue';

// Active Tab
const activeTab = ref('record'); // 'record', 'smiley', 'profile'

// 通知
const tasks = ref([
  { id: 1, text: '完成心理评估', completed: false },
  { id: 2, text: '查看体检通知', completed: true },
  { id: 3, text: '参与运动打卡', completed: false },
]);

const handleTaskClick = (task) => {
  task.completed = !task.completed;
  ElMessage.success(`任务 "${task.text}" 状态已更新`);
};

// 运动
const exerciseTypes = ['跑步', '步行', '游泳', '骑行', '网球'];
const currentExercise = ref('');
const isExercising = ref(false);
const exerciseStartTime = ref(null);
const exerciseDuration = ref(0);
let exerciseTimer = null;

const startExercise = () => {
  if (!currentExercise.value) {
    ElMessage.warning('请先选择运动类型');
    return;
  }
  isExercising.value = true;
  exerciseStartTime.value = Date.now();
  exerciseTimer = setInterval(() => {
    exerciseDuration.value = Math.round((Date.now() - exerciseStartTime.value) / 1000);
  }, 1000);
};

const stopExercise = () => {
  isExercising.value = false;
  clearInterval(exerciseTimer);
};

const uploadExerciseData = () => {
  ElMessage.success(`已上传 ${currentExercise.value} 数据，时长：${exerciseDuration.value}秒`);
  exerciseDuration.value = 0;
  currentExercise.value = '';
};

// 饮食
const mealTypes = ['早餐', '午餐', '晚餐', '夜宵'];
const currentMeal = ref('');
const foodItem = ref('');
const foodLog = ref([]);

const addFood = () => {
  if (!currentMeal.value || !foodItem.value) {
    ElMessage.warning('请选择餐次并输入食物');
    return;
  }
  foodLog.value.push({ meal: currentMeal.value, food: foodItem.value });
  foodItem.value = '';
  ElMessage.success('饮食记录已添加');
};

// 睡眠
const isSleeping = ref(false);
const sleepStartTime = ref(null);
const showSleepQualityModal = ref(false);
const sleepQualities = ['😩', '😕', '😐', '😊', '😁'];
const sleepRecord = ref({});

const startSleep = () => {
  isSleeping.value = true;
  sleepStartTime.value = Date.now();
};

const stopSleep = () => {
  const duration = Math.round((Date.now() - sleepStartTime.value) / 1000);
  const hours = Math.floor(duration / 3600);
  const minutes = Math.floor((duration % 3600) / 60);
  sleepRecord.value.duration = `${hours}小时 ${minutes}分钟`;
  isSleeping.value = false;
  showSleepQualityModal.value = true;
};

const setSleepQuality = (quality) => {
  sleepRecord.value.quality = quality;
  showSleepQualityModal.value = false;
  ElMessage.success(`睡眠记录已保存`);
};

// Smiley Face
const cameraInput = ref(null);
const uploadInput = ref(null);
const smileyPhoto = ref(null);

const takePhoto = () => {
  cameraInput.value.click();
};

const uploadPhoto = () => {
  uploadInput.value.click();
};

const onPhotoTaken = (event) => {
  const file = event.target.files[0];
  if (file) {
    smileyPhoto.value = URL.createObjectURL(file);
    ElMessage.success('照片已选择！');
  }
};

// Profile
const profile = ref({
  avatar: '/pic/student01.png',
  name: '金喜',
  department: '信息科学与技术学院',
  class: '软件工程2101班',
  birthday: '2003-08-15',
  hometown: '北京-朝阳',
  zodiac: '狮子座',
  mbti: 'ENFP',
  height: '180 cm',
  weight: '70 kg',
  bodyFat: '14%',
});

onUnmounted(() => {
  if (exerciseTimer) clearInterval(exerciseTimer);
});
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;700&display=swap');

.student-dashboard {
  max-width: 480px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Nunito', sans-serif;
  background-color: #f0f2f5;
  color: #333;
  padding-bottom: 80px; /* Space for bottom nav */
}

.header {
  text-align: center;
  margin-bottom: 30px;
}
.title {
    font-size: 2.2rem;
    font-weight: 700;
    background: linear-gradient(45deg, #6a11cb, #2575fc);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
.subtitle {
    font-size: 1rem;
    color: #667;
}

.card {
  background-color: #fff;
  border-radius: 20px;
  padding: 20px;
  margin-bottom: 25px;
  box-shadow: 0 8px 16px rgba(0,0,0,0.05);
  border: 1px solid #e8e8e8;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 24px rgba(0,0,0,0.08);
}

.card h2 {
  font-size: 1.25rem;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  font-weight: 700;
  color: #333;
}
.card h2 .el-icon {
  margin-right: 10px;
  color: #2575fc;
}

/* Notifications */
.notification-card ul { list-style: none; padding: 0; }
.notification-card li {
  padding: 12px 5px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.notification-card li:last-child { border-bottom: none; }
.notification-card li:hover { background-color: #fafafa; }
.notification-card li.completed span { text-decoration: line-through; color: #aaa; }
.notification-card .el-icon { margin-right: 10px; }

/* Exercise */
.exercise-tracker { text-align: center; }
.exercise-type { font-size: 1.1rem; margin-bottom: 10px; }
.timer {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 15px;
    background: linear-gradient(45deg, #ff9a9e, #fad0c4);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

/* Diet */
.food-log { list-style: none; padding: 0; margin-top: 15px; }
.food-log li { padding: 8px 0; border-bottom: 1px solid #f0f0f0; }
.food-log li:last-child { border-bottom: none; }
.meal-type { font-weight: 700; color: #2575fc; }

/* Sleep */
.sleeping-container p { text-align: center; margin-bottom: 15px; font-size: 1.1rem; color: #555; }
.sleep-summary { margin-top: 15px; border-top: 1px solid #f0f0f0; padding-top: 15px; font-size: 1.1rem; }
.quality-emoji { font-size: 1.5rem; }

/* Dialog */
.quality-options {
  display: flex;
  justify-content: space-around;
  font-size: 2.5rem;
}
.quality-options .emoji {
  cursor: pointer;
  transition: transform 0.2s ease;
}
.quality-options .emoji:hover {
  transform: scale(1.3);
}

/* Buttons */
.gradient-button, .gradient-button-success, .gradient-button-dark, .gradient-button-light {
    border: none;
    color: white;
    font-weight: 700;
    border-radius: 10px;
    padding: 15px 20px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.gradient-button { background-image: linear-gradient(45deg, #6a11cb 0%, #2575fc 100%); }
.gradient-button-success { background-image: linear-gradient(45deg, #11cb6a 0%, #25fc75 100%); }
.gradient-button-dark { background-image: linear-gradient(to right, #6a11cb 0%, #2575fc 100%); }
.gradient-button-light { background-image: linear-gradient(to right, #e0eafc, #cfdef3); color: #333;}

.gradient-button:hover, .gradient-button-success:hover, .gradient-button-dark:hover, .gradient-button-light:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.el-button--danger {
    background-color: #ff9a9e;
    border-color: #ff9a9e;
}

/* Smiley Face View */
.smiley-view .subtitle {
  text-align: center;
  margin-top: -10px;
  margin-bottom: 20px;
  color: #667;
}
.smiley-preview {
  width: 100%;
  border-radius: 15px;
  margin-bottom: 15px;
  object-fit: cover;
}

/* Profile View */
.profile-view {
  text-align: center;
}
.profile-header {
  margin-bottom: 20px;
}
.profile-avatar {
  border: 4px solid #fff;
  box-shadow: 0 4px 15px rgba(37, 117, 252, 0.3);
  margin-bottom: 15px;
}
.profile-name {
  font-size: 1.8rem;
  font-weight: 700;
  color: #333;
}
.profile-bio {
  color: #667;
  font-size: 1rem;
}
.profile-details .el-descriptions {
  background: #fff;
}
:deep(.tech-descriptions .el-descriptions__label.my-label) {
  background: #f5f9f4;
  font-weight: 700;
  color: #2575fc;
}
:deep(.tech-descriptions .el-descriptions__content) {
  font-weight: 500;
}

/* Bottom Navigation */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 480px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-top: 1px solid #e8e8e8;
  height: 65px;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.03);
}
.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #888;
  transition: color 0.3s ease;
  font-size: 12px;
}
.nav-item .el-icon {
  font-size: 22px;
  margin-bottom: 4px;
}
.nav-item.active {
  color: #2575fc;
}
.nav-item .special-button {
  background: linear-gradient(45deg, #6a11cb, #2575fc);
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(37, 117, 252, 0.4);
  transform: translateY(-15px);
  border: 3px solid white;
}
.nav-item .special-button .el-icon {
  font-size: 24px;
  margin: 0;
}
.nav-item.active .special-button {
  background: linear-gradient(45deg, #11cb6a, #25fc75);
}
</style> 