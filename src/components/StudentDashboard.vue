<template>
  <div class="student-dashboard" :class="[displayMode === 'pc' ? 'pc-layout' : 'mobile-layout']">
    
    <!-- 1. PC Sidebar (Only visible in PC mode) -->
    <aside v-if="displayMode === 'pc'" class="pc-sidebar">
      <div class="sidebar-header">
        <el-avatar :size="60" :src="profile.avatar" class="sidebar-avatar" />
        <div class="sidebar-user-info">
          <h3>{{ profile.name }}</h3>
          <p>{{ profile.mbti }} · {{ profile.department }}</p>
        </div>
      </div>
      <nav class="sidebar-menu">
        <div class="menu-item" :class="{active: activeTab === 'home'}" @click="activeTab = 'home'">
          <el-icon><HomeFilled /></el-icon> 首页概览
        </div>
        <div class="menu-item" :class="{active: activeTab === 'smiley'}" @click="activeTab = 'smiley'">
          <el-icon><ChatDotRound /></el-icon> 心灵树洞
        </div>
        <div class="menu-item" :class="{active: activeTab === 'health'}" @click="activeTab = 'health'">
          <el-icon><TrendCharts /></el-icon> 行动日志
        </div>
        <div class="menu-item" :class="{active: activeTab === 'profile'}" @click="activeTab = 'profile'">
          <el-icon><User /></el-icon> 个人中心
        </div>
      </nav>
      <div class="sidebar-footer">
        <el-button type="info" plain @click="toggleDisplayMode">
           <el-icon><Iphone /></el-icon> 切换至移动端
        </el-button>
      </div>
    </aside>

    <!-- 2. Main Container -->
    <main class="main-container">
      
      <!-- Top Bar (Mobile only, or minimized for PC) -->
      <header class="top-app-bar" v-if="displayMode === 'mobile' || activeTab !== 'profile'">
        <el-avatar v-if="displayMode === 'mobile'" :size="40" :src="profile.avatar" class="avatar-header" @click="activeTab = 'profile'"/>
        <div class="greeting-container">
          <span class="user-name">Hi, {{ profile.name }}</span>
          <span class="date-text">{{ currentDate }}</span>
        </div>
        <div class="header-actions">
           <el-icon v-if="displayMode === 'mobile'" class="toggle-icon" @click="toggleDisplayMode"><Monitor /></el-icon>
           <el-icon class="bell-icon"><Bell /></el-icon>
        </div>
      </header>

      <!-- Dashboard Body -->
      <div class="dashboard-body">
        
        <!-- 1. Home Tab: Premium Smart Cockpit -->
        <section v-if="activeTab === 'home'" class="view-home animate-entrance">
          
          <!-- A. AI Mesh Dashboard (核心元气价值区) -->
          <div class="glass-dashboard">
            <div class="dashboard-content">
              <div class="energy-visual-section">
                <div class="glow-ring">
                  <div class="inner-circle">
                    <span class="digit">88</span>
                    <span class="unit">%</span>
                    <span class="sub">META ENERGY</span>
                  </div>
                </div>
              </div>
              <div class="greeting-section">
                <div class="greeting-tag">AI MENTOR · ONLINE</div>
                <h2>早安，金喜！🌤️</h2>
                <p>今日预报有小雨，记得带伞。上午连排的高数是一场硬仗，建议保持 100% 专注状态。</p>
                <div class="medal-shelf">
                  <div class="medal-item"><span class="medal-icon">🏆</span> 本周 [情绪平和]</div>
                  <div class="medal-item"><span class="medal-icon">🔥</span> 连续学习 5 天</div>
                </div>
              </div>
            </div>
            <div class="dashboard-bg-mesh"></div>
          </div>

          <!-- B. Quick Record Matrix (从鬼东西变回艺术品) -->
          <div class="section-container">
            <h3 class="modern-header">每日行动记录 · <span class="sub">快速留存关键瞬间</span> <span class="dot"></span></h3>
            <div class="vital-grid">
              
              <!-- 1. 步数卡片 (Sport) -->
              <div class="vital-card-ios sport-theme" @click="handleQuickAction('运动')">
                <div class="v-head"><span class="v-icon">👣</span> <span class="v-title">行走步数</span><div class="plus-btn">+</div></div>
                <div class="v-body">
                   <div class="v-val">3,412<span>步</span></div>
                   <div class="v-mini-bars">
                      <div v-for="h in [40,60,90,50,100,70,30,80]" :key="h" class="bar" :style="{height: h+'%'}"></div>
                   </div>
                </div>
              </div>

              <!-- 2. 睡眠卡片 (Sleep) -->
              <div class="vital-card-ios sleep-theme" @click="handleQuickAction('睡眠')">
                <div class="v-head"><span class="v-icon">🌙</span> <span class="v-title">深度睡眠</span><div class="plus-btn">+</div></div>
                <div class="v-body">
                   <div class="v-val">6<span>h</span>29<span>m</span></div>
                   <div class="v-sleep-stages">
                      <div class="stage deep"></div><div class="stage rem"></div><div class="stage deep"></div><div class="stage light"></div>
                   </div>
                </div>
              </div>

              <!-- 3. 饮食卡片 (Diet) -->
              <div class="vital-card-ios diet-theme" @click="handleQuickAction('饮食')">
                <div class="v-head"><span class="v-icon">🍏</span> <span class="v-title">元气摄入</span><div class="plus-btn">+</div></div>
                <div class="v-body">
                   <div class="v-val">1,600<span>kcal</span></div>
                   <p class="v-desc">已达成当日计划的 80%</p>
                </div>
              </div>

              <!-- 4. 冥想 (Peace) -->
              <div class="vital-card-ios peace-theme" @click="handleQuickAction('冥想')">
                <div class="v-head"><span class="v-icon">🧘</span> <span class="v-title">静心时长</span><div class="plus-btn">+</div></div>
                <div class="v-body">
                   <div class="v-val">40<span>s</span></div>
                   <div class="v-wave-container">
                      <div class="wave" v-for="w in 4" :key="w"></div>
                   </div>
                </div>
              </div>

              <!-- 5. 心情 (Mood) -->
              <div class="vital-card-ios mood-theme" @click="handleQuickAction('心情')">
                <div class="v-head"><span class="v-icon">🌈</span> <span class="v-title">情绪色彩</span><div class="plus-btn">+</div></div>
                <div class="v-body">
                   <div class="v-mood-line">
                      <span v-for="c in ['#ff9800','#ff4081','#6a11cb','#2575fc']" :key="c" :style="{background: c}"></span>
                   </div>
                   <p class="v-desc">今日：平和且充满期待</p>
                </div>
              </div>

              <!-- 6. 微笑 (Smile) -->
              <div class="vital-card-ios smile-theme" @click="handleQuickAction('微笑')">
                <div class="v-head"><span class="v-icon">✨</span> <span class="v-title">微笑打卡</span><div class="plus-btn">+</div></div>
                <div class="v-body">
                   <div class="v-val">4/5<span>次</span></div>
                   <div class="v-smile-stars">⭐⭐⭐⭐🌑</div>
                </div>
              </div>
            </div>
          </div>

          <!-- C. Campus Vitality Line (校园活力线 - 曲线优化) -->
          <div class="section-container">
             <div class="premium-card vitality-card">
                <div class="card-header-modern">
                   <el-icon><TrendCharts /></el-icon> <span>校园活力线</span>
                   <span class="live-tag">LIVE · 全校实时</span>
                </div>
                <div class="vitality-viz">
                   <!-- Slimmer & Wider Curve for PC -->
                   <svg viewBox="0 0 800 100" class="curve-svg" preserveAspectRatio="none">
                      <path d="M0,70 Q100,20 200,50 T400,70 T600,30 T800,60" fill="none" stroke="url(#grad)" stroke-width="3" stroke-linecap="round" />
                      <defs>
                        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" style="stop-color:#6a11cb;stop-opacity:1" />
                          <stop offset="100%" style="stop-color:#2575fc;stop-opacity:1" />
                        </linearGradient>
                      </defs>
                   </svg>
                   <p class="viz-summary">🚀 当前校内 <span>4,210</span> 名同学正在同步共振，活跃指数较峰值提升 15%。</p>
                </div>
             </div>
          </div>

          <!-- D. Challenges List (全校挑战 - 依照截图) -->
          <div class="section-container challenges-wall">
             <h3 class="modern-header">全校探索与挑战 <span class="dot"></span></h3>
             <div class="quest-list">
                <div v-for="(item, idx) in challenges" :key="idx" class="quest-card">
                   <div class="quest-avatar" :style="{ borderColor: item.color }">{{ item.icon }}</div>
                   <div class="quest-body">
                      <div class="quest-titles">
                         <span class="q-main">{{ item.title }}</span>
                         <span class="q-sub">{{ item.subtitle }}</span>
                    </div>
                    <div class="q-progress-area">
                       <div class="q-stats-row"><span>{{ item.val }}</span> <span>剩余 {{ item.days }} 天</span></div>
                       <el-progress :percentage="item.progress" :color="item.color" :stroke-width="8" :show-text="false" />
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

       <section v-show="activeTab === 'health'" class="view-health animate-entrance">
          
          <!-- A. Date Control Strip -->
          <div class="calendar-strip">
             <div class="date-item" v-for="n in 7" :key="n" :class="{ 'active': n === selectedDateIndex }" @click="selectedDateIndex = n">
                <span class="day-name">3/{{ 15+n }}</span>
                <div class="day-icon" v-if="n === selectedDateIndex">📍</div>
                <div class="day-icon" v-else>☀️</div>
             </div>
          </div>
          <div class="activity-section">
             <h4 class="section-header-modern">今日数据详情</h4>
             
             <div class="activity-list">
                <!-- 1. 今日身心看板 (Daily All-in-One Dashboard) -->
                <div class="activity-group-card animate-entrance">
                   <div class="activity-hero-vitality">
                      <div class="hero-num-wrap">
                         <span class="hero-val">88</span>
                         <span class="hero-unit">元气值</span>
                      </div>
                      <div class="hero-user-status">
                         <span class="advice-text-inline">✨ 状态绝佳！今日已达成各项阶梯目标，你是最棒的。🏅</span>
                         <el-avatar :size="54" src="/pic/student02.png" class="hero-avatar-border" />
                      </div>
                   </div>

                   <div class="activity-main-info">
                      <div class="activity-type-row">
                         <span class="activity-type-title">室内骑车</span>
                         <el-tag size="small" type="success" effect="plain" class="core-sport-tag">今日核心运动</el-tag>
                      </div>
                      <div class="activity-time-range">
                         <el-icon><Stopwatch /></el-icon> 3月19日 11:57 - 12:33
                      </div>
                   </div>

                   <div class="detail-stats-grid-six">
                      <div class="stat-box">
                         <span class="s-val">35:41</span>
                         <span class="s-label">运动时长</span>
                      </div>
                      <div class="stat-box">
                         <span class="s-val">118<small class="s-unit">kcal</small></span>
                         <span class="s-label">卡路里</span>
                      </div>
                      <div class="stat-box">
                         <span class="s-val">5,280<small class="s-unit">步</small></span>
                         <span class="s-label">全天步数</span>
                      </div>
                      <div class="stat-box">
                         <span class="s-val">🌈 A+</span>
                         <span class="s-label">综合情绪</span>
                      </div>
                      <div class="stat-box">
                         <span class="s-val">06h 29m</span>
                         <span class="s-label">昨晚睡眠</span>
                      </div>
                      <div class="stat-box">
                         <span class="s-val">15<small class="s-unit">min</small></span>
                         <span class="s-label">深度冥想</span>
                      </div>
                   </div>

                   <!-- Heart Rate Viz -->
                   <div class="viz-section">
                      <div class="viz-title-row">
                         <span class="viz-label">心率分布曲线</span>
                         <span class="viz-range">99 - 146 BPM</span>
                      </div>
                      <div class="svg-wave-container">
                         <svg viewBox="0 0 400 100" class="curve-svg" preserveAspectRatio="none">
                            <path d="M0,80 Q50,20 100,50 T150,70 T200,30 T250,60 T300,20 T350,50 T400,30" 
                                  fill="none" stroke="#11cb6a" stroke-width="4" stroke-linecap="round" class="wave-path" />
                         </svg>
                      </div>
                   </div>
                </div>

                <!-- 2. 情绪记录集 (Emotional Stream) -->
                <div class="activity-group-card animate-entrance" style="background: linear-gradient(135deg, #fff0f6 20%, #ffffff 100%)">
                   <div class="activity-type-title" style="font-size: 22px;">情绪记录集</div>
                   <div class="activity-time-range"><el-icon><Sunrise /></el-icon> 今日累计记录 3 次情绪波动</div>
                   
                   <div class="activity-list" style="margin-top: 25px; gap: 20px;">
                      <div class="activity-item-compact" v-for="(m, i) in [
                         { t: '11:42', txt: '看到校园里的樱花开了，心情平和且期待。', tag: '平和', icon: '🌸' },
                         { t: '09:15', txt: '高数课听懂了一个很难的知识点，非常有成就感！', tag: '喜悦', icon: '🧠' }
                      ]" :key="i" style="border-left: 3px solid #6a11cb; padding-left: 15px;">
                         <div class="a-date" style="text-align:left; min-width:auto; margin-bottom:5px; color:#6a11cb;">{{ m.t }} · {{ m.tag }} {{ m.icon }}</div>
                         <div class="bubble" style="max-width:100%; border-radius:12px; background:rgba(255,255,255,0.9); font-size:14px; border: 1px solid #fceef3;">
                            {{ m.txt }}
                         </div>
                      </div>
                   </div>
                </div>

                <!-- 3. 运动记录集 (Sports Stream) -->
                <div class="activity-group-card animate-entrance" style="background: rgba(232, 255, 240, 0.4)">
                   <div class="activity-type-title" style="font-size: 22px;">运动记录集</div>
                   <div class="activity-time-range"><el-icon><Bicycle /></el-icon> 包含骑行、跑步及步行</div>
                   
                   <div class="activity-list" style="margin-top: 20px; gap: 15px;">
                      <div class="activity-item-compact" v-for="(s, i) in [
                         { t: '11:57', type: '室内骑行', val: '35min', cal: '118kcal', icon: '🚴‍♂️' },
                         { t: '08:05', type: '清晨快走', val: '1.2km', cal: '45kcal', icon: '🚶' }
                      ]" :key="i" style="border-left: 3px solid #11cb6a; padding-left: 15px;">
                         <div class="a-date" style="text-align:left; min-width:auto; margin-bottom:5px; color:#11cb6a;">{{ s.t }} · {{ s.type }} {{ s.icon }}</div>
                         <div class="record-bubble-row">
                            <div class="bubble-mini">时长/距离: <b>{{ s.val }}</b></div>
                            <div class="bubble-mini">消耗: <b>{{ s.cal }}</b></div>
                         </div>
                      </div>
                   </div>
                </div>

                <!-- 4. 睡眠记录集 (Sleep Log) -->
                <div class="activity-group-card animate-entrance" style="background: rgba(234, 245, 255, 0.5)">
                   <div class="activity-type-title" style="font-size: 22px;">睡眠与休息</div>
                   <div class="activity-time-range"><el-icon><Moon /></el-icon> 包含夜间睡眠与午间小憩</div>
                   
                   <div class="activity-list" style="margin-top: 20px; gap: 15px;">
                      <div class="activity-item-compact" v-for="(sl, i) in [
                         { t: '23:30 - 06:15', type: '夜间睡眠', val: '6h 45m', score: '92', icon: '🛌' },
                         { t: '13:00 - 13:30', type: '午间小憩', val: '30min', score: '85', icon: '💤' }
                      ]" :key="i" style="border-left: 3px solid #2575fc; padding-left: 15px;">
                         <div class="a-date" style="text-align:left; min-width:auto; margin-bottom:5px; color:#2575fc;">{{ sl.t }} · {{ sl.type }} {{ sl.icon }}</div>
                         <div class="record-bubble-row">
                            <div class="bubble-mini">时长: <b>{{ sl.val }}</b></div>
                            <div class="bubble-mini">质量分数: <b>{{ sl.score }} 分</b></div>
                         </div>
                      </div>
                   </div>
                </div>

                <!-- 5. 冥想与专注 (Zen Log) -->
                <div class="activity-group-card animate-entrance" style="background: rgba(243, 232, 255, 0.4)">
                   <div class="activity-type-title" style="font-size: 22px;">冥想与专注</div>
                   <div class="activity-time-range"><el-icon><Timer /></el-icon> 深度放松与学习专注记录</div>
                   
                   <div class="activity-list" style="margin-top: 20px; gap: 15px;">
                      <div class="activity-item-compact" v-for="(z, i) in [
                         { t: '21:00', type: '睡前冥想', val: '15min', status: '深度放松', icon: '🧘' },
                         { t: '14:20', type: '番茄专注', val: '25min', status: '高效学习', icon: '🍅' }
                      ]" :key="i" style="border-left: 3px solid #6a11cb; padding-left: 15px;">
                         <div class="a-date" style="text-align:left; min-width:auto; margin-bottom:5px; color:#6a11cb;">{{ z.t }} · {{ z.type }} {{ z.icon }}</div>
                         <div class="record-bubble-row">
                            <div class="bubble-mini">时长: <b>{{ z.val }}</b></div>
                            <div class="bubble-mini">达成: <b>{{ z.status }}</b></div>
                         </div>
                      </div>
                   </div>
                </div>

             </div>
          </div>
        </section>

        <!-- Tree Hole Tab -->
        <section v-if="activeTab === 'smiley'" class="view-smiley animate-fade-in chat-layout-standard">
          <div class="chat-card" :class="{'pc-mode': displayMode === 'pc'}">
             <div class="chat-header">
                <div class="assistant-info">
                   <div class="avatar-status">
                      <el-avatar :size="40" src="/pic/student02.png" />
                      <span class="status-dot"></span>
                   </div>
                   <div class="text-info">
                      <span class="name">AI 心理导师</span>
                      <span class="status">正在聆听中...</span>
                   </div>
                </div>
                <div class="header-actions">
                   <el-button link @click="activeTab = 'home'">返回首页</el-button>
                </div>
             </div>

             <div class="chat-messages" ref="chatScrollRef">
                <div class="msg-group bot">
                   <el-avatar :size="32" src="/pic/student02.png" />
                   <div class="bubble">
                      你好，金喜。我是你的 AI 心理伴侣。如果你感到压力、焦虑，或者只是想找人说说话，我随时都在这里。
                   </div>
                </div>
                <div class="msg-time"><span>今天 17:52</span></div>
                <div class="msg-group bot">
                   <el-avatar :size="32" src="/pic/student02.png" />
                   <div class="bubble">（所有对话内容均已加密，请放心倾诉）</div>
                </div>
             </div>

             <div class="chat-footer">
                <!-- PRD 03: Quick Inputs -->
                <div class="quick-tags">
                   <span v-for="tag in ['期中考试不理想心情不好', '体能太差了如何提升', '社恐不知道如何与同学相处']" 
                         :key="tag" class="tag-chip" @click="userInput = tag">
                      {{ tag }}
                   </span>
                </div>
                
                <div class="input-area-glass">
                   <div class="toolbar">
                      <el-button link :icon="Picture" class="tool-btn"></el-button>
                      <el-button link :icon="Microphone" class="tool-btn"></el-button>
                      <el-button link :icon="Compass" class="tool-btn"></el-button>
                   </div>
                   <div class="input-wrap">
                      <el-input
                         v-model="userInput"
                         type="textarea"
                         :autosize="{ minRows: 1, maxRows: 4 }"
                         placeholder="向 AI 倾诉你的想法..."
                         resize="none"
                         @keyup.enter.exact="startChat"
                         class="transparent-textarea"
                      />
                   </div>
                   <div class="footer-actions">
                      <el-button 
                        type="primary" 
                        circle 
                        :icon="Check" 
                        class="send-btn-circle" 
                        @click="startChat"
                        :disabled="!userInput"
                      />
                   </div>
                </div>
             </div>
          </div>
        </section>

        <!-- Profile Tab -->
        <section v-if="activeTab === 'profile'" class="view-profile animate-fade-in">
            <div class="card big-profile-card">
                <div class="pc-profile-top">
                  <el-avatar :size="120" :src="profile.avatar" />
                  <div class="profile-text">
                    <h2>{{ profile.name }}</h2>
                    <p class="tagline">热爱可抵岁月漫长 ✨</p>
                    <div class="badge-row">
                      <el-tag size="small" type="success">运动达人</el-tag>
                      <el-tag size="small" type="warning">早期鸟</el-tag>
                    </div>
                  </div>
                </div>
                <el-descriptions :column="displayMode === 'pc' ? 2 : 1" border class="m-t-20">
                  <el-descriptions-item label="院系专业">{{ profile.department }}</el-descriptions-item>
                  <el-descriptions-item label="学号">2023010482</el-descriptions-item>
                  <el-descriptions-item label="心理人格">{{ profile.mbti }}</el-descriptions-item>
                  <el-descriptions-item label="身高/体重">180cm / 70kg</el-descriptions-item>
                </el-descriptions>
                <el-button class="m-t-20" v-if="displayMode === 'mobile'" @click="activeTab = 'home'">返回概览</el-button>
            </div>
        </section>
      </div>
    </main>

    <!-- 3. Mobile Navigation Bar -->
    <nav v-if="displayMode === 'mobile'" class="bottom-nav">
      <div class="nav-item" :class="{active: activeTab === 'home'}" @click="activeTab = 'home'">
        <el-icon><HomeFilled /></el-icon><span>首页</span>
      </div>
      <div class="nav-item tree-hole-nav" :class="{active: activeTab === 'smiley'}" @click="activeTab = 'smiley'">
        <div class="special-action-btn"><el-icon><ChatDotRound /></el-icon></div>
        <span>树洞</span>
      </div>
      <div class="nav-item" :class="{active: activeTab === 'health'}" @click="activeTab = 'health'">
        <el-icon><TrendCharts /></el-icon><span>成长</span>
      </div>
    </nav>

    <!-- Floating Mode Toggle for PC -->
    <div v-if="displayMode === 'mobile'" class="floating-pc-toggle" @click="toggleDisplayMode">
       <el-icon><Monitor /></el-icon> PC
    </div>

    <!-- Modals -->
    <el-dialog title="今天睡得怎么样？" v-model="showSleepQualityModal" width="90%" center class="custom-dialog">
      <div class="quality-options">
        <span v-for="q in ['😩', '😕', '😐', '😊', '😁']" :key="q" @click="setSleepQuality(q)" class="emoji">{{ q }}</span>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue';
import { ElMessage } from 'element-plus';
import { 
  Bell, HomeFilled, ChatDotRound, TrendCharts, 
  Stopwatch, ForkSpoon, MostlyCloudy, Microphone, CameraFilled, Bicycle, Aim, Sunrise, Star,
  Check, Odometer, Monitor, Iphone, User, Plus, Picture, FolderOpened, MoreFilled, Close, Compass
} from '@element-plus/icons-vue';

const displayMode = ref('pc');
const activeTab = ref('home');
const selectedDateIndex = ref(5);
const currentDate = ref(new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'short' }));

// Smart Caring Stream Mock Data (PRD 02)
const caringItems = ref([
  { 
    title: '学业辅导 Copilot', 
    desc: '我们注意到你最近深度工作时长下降，建议今晚开启 [专注模式]。', 
    icon: 'Stopwatch', type: 'academic', btnText: '去专注', btnType: 'primary' 
  },
  { 
    title: '就业发展顾问', 
    desc: '你的简历诊断有新建议：[数据分析]能力描述可参考 STAR 法则优化。', 
    icon: 'TrendCharts', type: 'career', btnText: '看优化', btnType: 'warning' 
  },
  { 
    title: '科研项目助手', 
    desc: '距离大创结项仅剩 3 天，系统已为你准备好实验数据草拟报告。', 
    icon: 'FolderOpened', type: 'research', btnText: '去生成', btnType: 'success' 
  }
]);

// Weekly Trends Mock Data (Apple Health Style)
const weeklyStats = ref([
  { day: 'Mon', energy: 65, steps: 4200, sleep: 6.2 },
  { day: 'Tue', energy: 78, steps: 6100, sleep: 7.5 },
  { day: 'Wed', energy: 82, steps: 5400, sleep: 7.0 },
  { day: 'Thu', energy: 72, steps: 3200, sleep: 5.8 },
  { day: 'Fri', energy: 88, steps: 7200, sleep: 8.0 },
  { day: 'Sat', energy: 92, steps: 8500, sleep: 8.5 },
  { day: 'Sun', energy: 88, steps: 5280, sleep: 7.5 }
]);

const challenges = ref([
  { title: '深层睡眠达人', subtitle: '睡意沉沉，小猴打盹', progress: 80, val: '121h / 150h', days: 12, icon: '🛌', color: '#6a11cb' },
  { title: '正念冥想初探', subtitle: '精神抖擞，活力开环', progress: 30, val: '0 / 10 天', days: 12, icon: '🧘‍♀️', color: '#11cb6a' },
  { title: '阳光入怀 · 笑容征集', subtitle: '每天开启一次微笑模式', progress: 50, val: '5 / 10 次', days: 5, icon: '☀️', color: '#ff9800' },
  { title: '校园漫步马拉松', subtitle: '感受微风，缓解学业焦虑', progress: 15, val: '2.9 / 20 km', days: 28, icon: '🚶‍♂️', color: '#2575fc' }
]);

const quickActions = ref([
  { label: '睡眠', icon: 'MostlyCloudy', color: '#6a11cb', bg: '#f0f4ff' },
  { label: '饮食', icon: 'ForkSpoon', color: '#ff9800', bg: '#fff7ed' },
  { label: '运动', icon: 'Bicycle', color: '#11cb6a', bg: '#f0fdf4' },
  { label: '冥想', icon: 'Aim', color: '#2575fc', bg: '#eef2ff' },
  { label: '心情', icon: 'Sunrise', color: '#ff4081', bg: '#fff0f6' },
  { label: '微笑', icon: 'Star', color: '#ffd600', bg: '#fffdf0' }
]);

const userInput = ref('');
const chatScrollRef = ref(null);


const handleQuickAction = (label) => {
  ElMessage({
    message: `✨ ${label}数据已成功留存，正在为您同步至身心动态看板...`,
    type: 'success',
    duration: 2000
  });
  // 延迟一小会儿跳转，让用户看清成功提示
  setTimeout(() => {
    activeTab.value = 'health';
  }, 500);
};

const profile = ref({
  avatar: '/pic/student02.png',
  name: '金喜',
  department: '信息科学学院 · 软件工程',
  mbti: 'ENFP-T 竞选者',
  weight: '70 kg',
});

// Logic
const toggleDisplayMode = () => {
  displayMode.value = displayMode.value === 'pc' ? 'mobile' : 'pc';
  ElMessage.info(`已切换至 ${displayMode.value === 'pc' ? 'PC' : '移动端'} 布局预览`);
};

const isSleeping = ref(false);
const showSleepQualityModal = ref(false);
const startSleep = () => { isSleeping.value = true; ElMessage.success('晚安，开始记录睡眠'); };
const stopSleep = () => { isSleeping.value = false; showSleepQualityModal.value = true; };
const setSleepQuality = (q) => { showSleepQualityModal.value = false; ElMessage.success('睡眠记录保存成功'); };

const isExercising = ref(false);
const currentExercise = ref('');
const exerciseDuration = ref(0);
let timer = null;
const startExercise = () => { isExercising.value = true; timer = setInterval(() => exerciseDuration.value++, 1000); };
const stopExercise = () => { isExercising.value = false; clearInterval(timer); ElMessage.success('运动数据已上传'); };

const foodItem = ref('');
const foodLog = ref([{meal: '早餐', food: '全麦面包+牛奶'}]);
const addFood = () => { if(foodItem.value) { foodLog.value.push({meal: '刚才', food: foodItem.value}); foodItem.value = ''; ElMessage.success('饮食已记录'); } };

const startChat = () => { if(userInput.value) { ElMessage.success('消息已发送给 AI'); userInput.value = ''; } };

onUnmounted(() => clearInterval(timer));
</script>

<style scoped>
.animate-entrance { animation: floatUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
@keyframes floatUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

.student-dashboard {
  --primary-color: #6a11cb;
  --secondary-color: #2575fc;
  --bg-color: #f4f7fb;
  transition: all 0.4s ease;
  min-height: 100vh;
  display: flex;
}

.mobile-layout {
  max-width: 450px;
  margin: 0 auto;
  flex-direction: column;
  background-color: var(--bg-color);
  box-shadow: 0 0 50px rgba(0,0,0,0.1);
  padding-bottom: 80px;
}
.mobile-layout .main-container {
  width: 100%;
  padding: 0 20px;
  box-sizing: border-box;
}

.pc-layout { width: 100%; background-color: #eef2f7; }
.pc-sidebar {
  width: 280px;
  background: white;
  border-right: 1px solid #dee2e6;
  display: flex;
  flex-direction: column;
  padding: 40px 20px;
}
.sidebar-header { text-align: center; margin-bottom: 50px; }
.sidebar-avatar { border: 3px solid var(--primary-color); margin-bottom: 15px; }
.sidebar-menu { flex: 1; }
.menu-item {
  display: flex; align-items: center; padding: 15px 20px; margin-bottom: 10px;
  border-radius: 12px; cursor: pointer; color: #555; transition: 0.2s;
}
.menu-item:hover { background: #f0f4ff; color: var(--primary-color); }
.menu-item.active { background: var(--primary-color); color: white; box-shadow: 0 4px 12px rgba(106, 17, 203, 0.3); }
.menu-item .el-icon { margin-right: 12px; font-size: 20px; }

.pc-layout .main-container { flex: 1; padding: 30px 40px; overflow-y: auto; max-height: 100vh; }

.top-app-bar { display: flex; align-items: center; padding: 20px 0; justify-content: space-between; }
.greeting-container .user-name { font-size: 24px; font-weight: 800; }
.header-actions { display: flex; gap: 15px; align-items: center; }
.header-actions .el-icon { font-size: 22px; cursor: pointer; color: #555; }

/* --- PREMIUM UI: Cockpit Evolution --- */
.view-home { padding-bottom: 50px; }

/* A. Mesh Dashboard */
.glass-dashboard {
  position: relative;
  background: #1a1a2e;
  border-radius: 28px;
  padding: 35px;
  color: white;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
  display: flex;
  margin-bottom: 30px;
}
.premium-card {
  background: white; border-radius: 30px; padding: 25px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.02); border: 1px solid #f8fafc;
}
.dashboard-content { position: relative; z-index: 5; display: flex; gap: 40px; align-items: center; width: 100%; }
.dashboard-bg-mesh {
  position: absolute; top: 0; left: 0; width: 100%; height: 100%;
  background: radial-gradient(at 0% 0%, #6a11cb 0%, transparent 50%),
              radial-gradient(at 100% 0%, #2575fc 0%, transparent 50%),
              radial-gradient(at 50% 100%, #ff0080 0%, transparent 50%);
  opacity: 0.6; filter: blur(60px); z-index: 1;
}

/* Energy Ring */
.glow-ring {
  width: 140px; height: 140px; border-radius: 50%;
  background: conic-gradient(from 180deg at 50% 50%, #6a11cb 0deg, #2575fc 180deg, transparent 360deg);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 0 30px rgba(106, 17, 203, 0.4);
  animation: rotateGlow 10s linear infinite;
}
@keyframes rotateGlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

.inner-circle {
  width: 120px; height: 120px; background: #1a1a2e; border-radius: 50%;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  transform: rotate(-0deg); /* Counter-rotate to keep text straight */
}
.inner-circle .digit { font-size: 42px; font-weight: 900; line-height: 1; margin-top: 10px; }
.inner-circle .unit { font-size: 14px; opacity: 0.7; }
.inner-circle .sub { font-size: 8px; letter-spacing: 2px; opacity: 0.5; margin-top: 5px; }

.greeting-section h2 { font-size: 28px; margin: 10px 0; font-weight: 800; }
.greeting-section p { font-size: 14px; opacity: 0.85; line-height: 1.6; max-width: 480px; }
.greeting-tag { font-size: 10px; background: rgba(255,255,255,0.1); padding: 4px 12px; border-radius: 50px; display: inline-block; border: 1px solid rgba(255,255,255,0.2); }

.medal-shelf { display: flex; gap: 12px; margin-top: 20px; }
.medal-item { background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); padding: 8px 15px; border-radius: 12px; font-size: 12px; display: flex; align-items: center; gap: 8px; }



/* --- B. Vital Matrix Header --- */
.section-container { margin-bottom: 40px; }
.modern-header { font-size: 20px; font-weight: 900; display: flex; align-items: center; gap: 10px; margin-bottom: 25px; color: #1e293b; }
.modern-header .dot { width: 8px; height: 8px; background: #6a11cb; border-radius: 50%; }
.modern-header .sub { font-size: 13px; font-weight: 400; color: #94a3b8; margin-left: 5px; }

/* --- B. Vital Matrix (Apple Health / Grow style) --- */
.vital-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}
.vital-card-ios {
  background: white; border-radius: 28px; padding: 22px;
  display: flex; flex-direction: column; gap: 15px; min-height: 160px;
  position: relative; cursor: pointer; border: 1px solid #f8fafc;
  box-shadow: 0 10px 40px rgba(0,0,0,0.02);
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}
.vital-card-ios:hover { transform: translateY(-10px); box-shadow: 0 20px 50px rgba(0,0,0,0.06); }

/* Card Internals */
.v-head { display: flex; align-items: center; gap: 10px; }
.v-icon { font-size: 20px; }
.v-title { font-size: 13px; font-weight: 800; color: #94a3b8; letter-spacing: 0.5px; }
.plus-btn { 
  position: absolute; top: 15px; right: 15px; 
  width: 26px; height: 26px; background: #6a11cb; color: white;
  border-radius: 50%; display: flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 900; box-shadow: 0 5px 15px rgba(106, 17, 203, 0.2);
}

.v-body { flex: 1; display: flex; flex-direction: column; gap: 10px; justify-content: flex-end; }
.v-val { font-size: 30px; font-weight: 900; color: #1e293b; letter-spacing: -1px; line-height: 1; }
.v-val span { font-size: 14px; font-weight: 700; color: #94a3b8; margin-left: 4px; }
.v-desc { font-size: 12px; color: #64748b; font-weight: 600; }

/* Mini Charts */
.v-mini-bars { display: flex; align-items: flex-end; gap: 4px; height: 40px; margin-top: 5px; }
.v-mini-bars .bar { flex: 1; background: #f1f5f9; border-radius: 6px; min-width: 6px; }
.sport-theme .bar:last-child, .sport-theme .bar:nth-last-child(2) { background: #11cb6a; }

.v-sleep-stages { display: flex; gap: 4px; height: 10px; margin-top: 5px; border-radius: 50px; overflow: hidden; }
.stage { height: 100%; border-radius: 50px; }
.stage.deep { background: #6a11cb; width: 45%; }
.stage.rem { background: #2575fc; width: 25%; }
.stage.light { background: #e2e8f0; width: 30%; }

.v-mood-line { display: flex; height: 8px; border-radius: 50px; overflow: hidden; margin-top: 10px; }
.v-mood-line span { flex: 1; height: 100%; }

.v-smile-stars { font-size: 12px; margin-top: 5px; color: #ffd600; letter-spacing: 2px; }

.v-wave-container { display: flex; align-items: center; gap: 4px; height: 24px; }
.wave { width: 4px; height: 12px; background: #2575fc; border-radius: 50px; animation: bounce 1.2s infinite alternate; }
.wave:nth-child(2) { animation-delay: 0.2s; height: 22px; }
.wave:nth-child(3) { animation-delay: 0.4s; height: 16px; }

@keyframes bounce { from { transform: scaleY(0.6); opacity: 0.7; } to { transform: scaleY(1.3); opacity: 1; } }

/* Mobile Adjustments */
.mobile-layout .vital-grid { grid-template-columns: repeat(2, 1fr); gap: 15px; }
.mobile-layout .vital-card-ios { padding: 15px; border-radius: 24px; min-height: 140px; }
.mobile-layout .v-val { font-size: 24px; }

/* --- C. Vitality Lineviz (Slimmer) --- */

/* --- C. Vitality Lineviz (Slimmer) --- */
.vitality-card { padding: 30px; background: white; margin-bottom: 30px; border-radius: 30px; }
.vitality-viz { margin-top: 15px; }
.curve-svg { 
  width: 100%; height: 60px; 
  filter: drop-shadow(0 5px 8px rgba(106, 17, 203, 0.15)); 
  opacity: 0.9;
}
.viz-summary { font-size: 13px; color: #64748b; margin-top: 20px; font-weight: 500; }

/* --- D. Challenges Wall --- */
.challenges-wall { padding-bottom: 40px; }
.quest-list { display: flex; flex-direction: column; gap: 15px; }
.quest-card {
  background: white; border-radius: 24px; padding: 18px;
  display: flex; gap: 18px; align-items: center;
  border: 1px solid #f8fafc; box-shadow: 0 4px 15px rgba(0,0,0,0.01);
}
.quest-avatar { 
  width: 60px; height: 60px; border-radius: 50%; border: 3px solid #f1f5f9;
  display: flex; align-items: center; justify-content: center; font-size: 28px;
  flex-shrink: 0;
}
.quest-body { flex: 1; display: flex; flex-direction: column; gap: 10px; }
.quest-titles { display: flex; flex-direction: column; }
.q-main { font-size: 16px; font-weight: 900; color: #1e293b; }
.q-sub { font-size: 12px; color: #94a3b8; font-weight: 600; margin-top: 2px; }

.q-progress-area { display: flex; flex-direction: column; gap: 8px; }
.q-stats-row { display: flex; justify-content: space-between; font-size: 11px; color: #94a3b8; font-weight: 700; }

/* Responsive Grid Adjustments */
.mobile-layout .quick-card-grid { grid-template-columns: repeat(2, 1fr); }
.mobile-layout .quest-avatar { width: 50px; height: 50px; font-size: 24px; }
.mobile-layout .q-main { font-size: 14px; }
.mobile-layout .plus-trigger { width: 20px; height: 20px; top: 10px; right: 10px; }
.mobile-layout .glass-dashboard { flex-direction: column; padding: 25px; text-align: center; }
.mobile-layout .dashboard-content { flex-direction: column; gap: 20px; }
.mobile-layout .greeting-section p { font-size: 13px; }
.mobile-layout .node-card { flex-direction: column; text-align: center; gap: 15px; }
.mobile-layout .apple-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
.mobile-layout .mini-card-ios { padding: 15px; border-radius: 24px; min-height: 120px; }
.mobile-layout .meter-content .pct { font-size: 36px; }



/* --- NEW EVOLUTION: Apple/Grow Style Health Tab --- */
.view-health { 
  padding: 0 0 60px; max-width: 900px; margin: 0 auto; min-height: 100vh;
  position: relative;
}
.view-health::before {
  content: ""; position: absolute; top: -100px; left: -20%; width: 140%; height: 600px;
  background: radial-gradient(circle at 50% 0%, rgba(106, 17, 203, 0.05) 0%, transparent 70%);
  z-index: -1; pointer-events: none;
}

/* Date Strip */
.calendar-strip { display: flex; justify-content: space-between; margin-bottom: 30px; padding: 0 10px; }
.date-item { 
  display: flex; flex-direction: column; align-items: center; gap: 8px; width: 45px; padding: 10px 0;
  border-radius: 18px; color: #a0a0a0; transition: 0.3s;
}
.date-item.active { background: #6a11cb; color: white; box-shadow: 0 8px 20px rgba(106, 17, 203, 0.3); }
.day-name { font-size: 14px; font-weight: 700; }
.day-icon { font-size: 16px; }

/* Life Hero (Enhanced) */
.life-status-hero { 
  background: white; border-radius: 40px; padding: 40px 20px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.03); 
  display: flex; flex-direction: column; align-items: center; 
  margin-bottom: 40px; text-align: center; border: 1px solid #f1f5f9;
  background: linear-gradient(180deg, #ffffff 0%, #f8faff 100%);
}
.status-ring-wrap { position: relative; margin-bottom: 20px; filter: drop-shadow(0 10px 20px rgba(106, 17, 203, 0.1)); }
.meter-content { display: flex; flex-direction: column; align-items: center; transform: translateY(10px); }
.meter-content .pct { font-size: 52px; font-weight: 1000; color: #1e293b; letter-spacing: -2px; }
.meter-content .status-txt { font-size: 14px; color: #6a11cb; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; }
.user-avatar-inner { 
  position: absolute; bottom: -5px; left: 50%; transform: translateX(-50%); 
  border: 4px solid white; border-radius: 50%; box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}
.hero-advice { font-size: 14px; color: #475569; font-weight: 600; width: 85%; line-height: 1.6; }

/* Custom Metric Accents */
.card-footer-info { font-size: 11px; color: #94a3b8; font-weight: 600; margin-top: auto; }
.mood-bg { background: #fff0f6 !important; color: #ff4081; }
.zen-bg { background: #eef2ff !important; color: #1e293b; }
.sleep-bg { background: #f5f3ff !important; color: #6a11cb; }
.sport-bg { background: #f0fdf4 !important; color: #11cb6a; }

/* Apple Grid Enhancement */
.apple-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin: 30px 0; }
.section-header-modern { font-size: 18px; font-weight: 800; color: #1e293b; margin: 35px 0 20px; display: flex; align-items: center; gap: 10px; }
.section-header-modern::before { content: ""; width: 4px; height: 18px; background: var(--primary-color); border-radius: 10px; }

/* Activity Card Extra Info */
.a-info .a-title { font-size: 15px; font-weight: 800; color: #1e293b; margin-bottom: 4px; }
.a-info .a-meta { font-size: 12px; color: #94a3b8; font-weight: 600; }
.a-date { font-size: 12px; color: #cbd5e1; font-weight: 800; text-align: right; min-width: 60px; }
.mini-card-ios { 
  background: white; border-radius: 32px; padding: 25px; 
  box-shadow: 0 10px 40px rgba(0,0,0,0.02); border: 1px solid #f8fafc;
  display: flex; flex-direction: column; gap: 12px; min-height: 150px;
  background: linear-gradient(135deg, #ffffff 0%, #f9faff 100%);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.mini-card-ios:hover { transform: translateY(-5px); box-shadow: 0 15px 45px rgba(0,0,0,0.05); }
.mini-card-ios.double-wide { grid-column: span 2; }
.mini-card-ios .m-head { font-size: 22px; font-weight: 1000; color: #1e293b; display: flex; align-items: center; gap: 8px; letter-spacing: -0.5px; }
.mini-card-ios .m-head small { font-size: 13px; color: #94a3b8; font-weight: 600; }
.mini-card-ios .m-label { font-size: 11px; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; }

/* --- Activity Detail Cockpit (Updated to Daily Summary) --- */
.activity-group-card {
  background: white; border-radius: 35px; padding: 30px; 
  margin-bottom: 25px; box-shadow: 0 10px 40px rgba(0,0,0,0.03); 
  border: 1px solid #f8fafc; position: relative; overflow: hidden;
}
.activity-hero-vitality { 
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; 
}
.hero-num-wrap { display: flex; align-items: baseline; gap: 8px; }
.hero-val { font-size: 72px; font-weight: 1000; color: #1e293b; letter-spacing: -3px; line-height: 1; }
.hero-unit { font-size: 20px; font-weight: 800; color: #94a3b8; }

.hero-user-status { display: flex; align-items: center; gap: 15px; flex: 1; justify-content: flex-end; }
.advice-text-inline { 
  font-size: 13px; color: #64748b; font-weight: 700; line-height: 1.5; 
  text-align: right; max-width: 200px;
}
.hero-avatar-border { border: 3px solid #f1f5f9; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }

.activity-main-info { margin-bottom: 25px; }
.activity-type-row { display: flex; align-items: center; gap: 12px; }
.activity-type-title { font-size: 26px; font-weight: 1000; color: #1e293b; letter-spacing: -0.5px; }
.core-sport-tag { border-radius: 6px; font-weight: 800; }
.activity-time-range { font-size: 13px; color: #94a3b8; font-weight: 600; display: flex; align-items: center; gap: 6px; margin-top: 8px; }

.detail-stats-grid-six { 
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px 15px; 
  margin: 30px 0; border-top: 1px solid #f1f5f9; padding-top: 30px;
}
.stat-box .s-val { font-size: 20px; font-weight: 900; color: #1e293b; display: block; letter-spacing: -0.5px; }
.stat-box .s-label { font-size: 11px; color: #94a3b8; font-weight: 700; text-transform: uppercase; margin-top: 5px; display: block; }

.viz-section { margin-top: 35px; border-top: 1px solid #f1f5f9; padding-top: 25px; }
.viz-title-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.viz-label { font-size: 16px; font-weight: 1000; color: #1e293b; }
.viz-range { font-size: 13px; color: #94a3b8; font-weight: 700; }

.svg-wave-container { width: 100%; height: 140px; margin: 20px 0 35px; }

.zones-list { display: flex; flex-direction: column; gap: 14px; }
.zone-row { display: flex; align-items: center; gap: 15px; font-size: 12px; font-weight: 700; color: #1e293b; }
.zone-tag { width: 60px; color: #94a3b8; font-size: 11px; }
.zone-progress-wrap { flex: 1; height: 14px; background: #f1f5f9; border-radius: 50px; overflow: hidden; position: relative; }
.zone-bar { height: 100%; border-radius: 50px; transition: width 1s ease-in-out; }
.z-time { width: 45px; text-align: right; color: #1e293b; font-weight: 800; }

/* Existing activity item cleanup */
.activity-list { display: flex; flex-direction: column; gap: 20px; }
.activity-item-compact { margin-bottom: 5px; }
.record-bubble-row { display: flex; gap: 10px; margin-top: 5px; }
.bubble-mini { 
  background: rgba(255,255,255,0.7); padding: 5px 12px; 
  border-radius: 8px; font-size: 12px; color: #475569;
  border: 1px solid rgba(0,0,0,0.03);
}
.bubble-mini b { color: #1e293b; font-weight: 800; }

/* Tree Hole (Chat UI) */
.chat-layout-standard { 
  height: calc(100vh - 120px); display: flex; justify-content: center; padding-top: 10px; 
}
.pc-layout .chat-layout-standard { height: calc(100vh - 180px); }
.mobile-layout .chat-layout-standard { height: 600px; }

.chat-card {
  width: 100%; max-width: 900px; height: 95%; background: white;
  border-radius: 20px; border: 1px solid #eee; display: flex; flex-direction: column; overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}
.chat-header { 
  padding: 15px 20px; border-bottom: 1px solid #f0f0f0; 
  display: flex; justify-content: space-between; align-items: center; background: #fafafa;
}
.assistant-info { display: flex; align-items: center; gap: 12px; }
.avatar-status { position: relative; }
.status-dot { 
  position: absolute; bottom: 2px; right: 2px; width: 10px; height: 10px; 
  background: #52c41a; border-radius: 50%; border: 2px solid white; 
}
.text-info { display: flex; flex-direction: column; }
.text-info .name { font-size: 15px; font-weight: 800; color: #1e293b; }
.text-info .status { font-size: 11px; color: #94a3b8; font-weight: 600; }

.chat-messages { flex: 1; padding: 20px; overflow-y: auto; background: #fdfdfd; display: flex; flex-direction: column; gap: 20px; }
.msg-group { display: flex; gap: 12px; }
.msg-group.bot .bubble { background: #f0f2f5; color: #1e293b; border-bottom-left-radius: 2px; }
.msg-group.user { flex-direction: row-reverse; }
.msg-group.user .bubble { background: var(--primary-color); color: white; border-bottom-right-radius: 2px; }
.bubble { max-width: 75%; padding: 12px 18px; border-radius: 18px; font-size: 14px; line-height: 1.6; font-weight: 500; }
.msg-time { text-align: center; margin: 10px 0; }
.msg-time span { font-size: 11px; color: #cbd5e1; background: #f8fafc; padding: 2px 10px; border-radius: 10px; font-weight: 700; }

.chat-footer { 
  border-top: 1px solid #f0f0f0; padding: 15px 20px; background: white; 
}
.quick-tags { display: flex; gap: 10px; margin-bottom: 12px; overflow-x: auto; padding-bottom: 5px; scrollbar-width: none; }
.quick-tags::-webkit-scrollbar { display: none; }
.tag-chip {
  white-space: nowrap; background: #f1f5f9; padding: 6px 14px; border-radius: 50px;
  font-size: 11px; font-weight: 700; color: #64748b; cursor: pointer;
  transition: 0.3s; border: 1px solid transparent;
}
.tag-chip:hover { background: #eef2ff; color: #6a11cb; border-color: #e0e7ff; }

.input-area-glass {
  background: #f8fafc; border-radius: 24px; padding: 10px 15px;
  display: flex; align-items: flex-end; gap: 10px; border: 1px solid #f1f5f9;
}
.toolbar { display: flex; align-items: center; padding-bottom: 2px; }
.tool-btn { font-size: 20px; color: #94a3b8; }
.tool-btn:hover { color: var(--primary-color); }
.input-wrap { flex: 1; padding: 0 5px; }
.transparent-textarea :deep(.el-textarea__inner) { 
  background: transparent !important; box-shadow: none !important; border: none !important;
  padding: 8px 0 !important; font-size: 14px; color: #1e293b; font-family: inherit;
}
.send-btn-circle {
  width: 36px; height: 36px; border-radius: 50%;
  background: var(--primary-color); border: none;
  box-shadow: 0 4px 10px rgba(106, 17, 203, 0.3);
  display: flex; align-items: center; justify-content: center;
}
.send-btn-circle:disabled { opacity: 0.4; }

/* Bottom Nav */
.bottom-nav {
  position: fixed; bottom: 0; left: 50%; transform: translateX(-50%);
  width: 450px; height: 80px; background: rgba(255,255,255,0.9);
  backdrop-filter: blur(15px); display: flex; justify-content: space-around; align-items: flex-end; padding-bottom: 15px;
  border-top-left-radius: 25px; border-top-right-radius: 25px; box-shadow: 0 -5px 25px rgba(0,0,0,0.05); z-index: 1000;
}
.nav-item { display: flex; flex-direction: column; align-items: center; color: #aaa; cursor: pointer; }
.nav-item.active { color: var(--primary-color); }
.special-action-btn {
  width: 56px; height: 56px; background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  border-radius: 20px; display: flex; align-items: center; justify-content: center; color: white;
  transform: translateY(-15px); box-shadow: 0 8px 20px rgba(37, 117, 252, 0.4);
}

.floating-pc-toggle {
  position: fixed; right: 20px; bottom: 100px; padding: 10px 15px;
  background: white; border-radius: 50px; box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: 700; z-index: 2000;
}

.animate-fade-in { animation: fadeIn 0.4s ease-out; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

.quality-options { display: flex; justify-content: space-around; font-size: 32px; cursor: pointer; }
</style>