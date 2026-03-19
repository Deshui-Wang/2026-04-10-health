<template>
  <div class="knowledge-base-page">

    <div class="page-content">
      <div class="content-header">
        <h2>知识库</h2>
        <div class="actions">
          <el-checkbox>所有知识库</el-checkbox>

          <el-input placeholder="搜索" prefix-icon="el-icon-search" style="width: 200px; margin-left: 12px;"></el-input>
        </div>
      </div>

      <div class="knowledge-grid">
        <el-row :gutter="20">
          <el-col :span="6" v-for="item in knowledgeItems" :key="item.id">
            <el-card class="box-card item-card">
              <div class="item-card-header">
                <div class="file-icon">
                  <svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" data-v-ea893728=""><path fill="currentColor" d="M160 160v704h704V160H160zm-32-64h768a32 32 0 0 1 32 32v768a32 32 0 0 1-32 32H128a32 32 0 0 1-32-32V128a32 32 0 0 1 32-32z"></path><path fill="currentColor" d="M384 288h256a32 32 0 0 1 32 32v192a32 32 0 0 1-32 32H384a32 32 0 0 1-32-32V320a32 32 0 0 1 32-32zm32 32v128h192V320H416zM288 576h448a32 32 0 0 1 0 64H288a32 32 0 0 1 0-64zm0 128h448a32 32 0 0 1 0 64H288a32 32 0 0 1 0-64z"></path></svg>
                </div>
                <div class="item-info">
                  <h4>{{ item.title }}</h4>
                  <p class="meta">{{ item.meta }}</p>
                </div>
              </div>
              <p class="description">{{ item.description }}</p>
              <div class="item-card-footer">
                <el-button text v-if="item.addTag">
                  <span class="add-tag-icon">+</span> 添加标签
                </el-button>
                <el-button text v-else-if="item.options" class="more-options" @click="openSendDialog(item)">
                  ...
                </el-button>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </div>

    <el-dialog
      v-model="dialogVisible"
      title="发送模板"
      width="500"
      @close="selectedStudent = ''"
    >
      <div style="display: flex; flex-direction: column; gap: 8px;">
        <div>将模板 <strong>"{{ selectedTemplate?.title }}"</strong> 发送给:</div>
        <el-select v-model="selectedStudent" placeholder="请选择学生" style="width: 100%;">
          <el-option
            v-for="student in students"
            :key="student.id"
            :label="student.name"
            :value="student.id"
          />
        </el-select>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <div v-if="scholarshipApplicationUrl" class="qr-code-container">
            <qrcode-vue :value="scholarshipApplicationUrl" :size="100" level="H" />
            <p>手机扫码，在线填写</p>
          </div>
          <el-button @click="dialogVisible = false">关闭</el-button>
          <el-button type="primary" @click="sendTemplate">
            发送
          </el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import { ElRow, ElCol, ElCard, ElButton, ElLink, ElCheckbox, ElSelect, ElInput } from 'element-plus';


const iconDoc = '<path fill="currentColor" d="M160 160v704h704V160H160zm-32-64h768a32 32 0 0 1 32 32v768a32 32 0 0 1-32 32H128a32 32 0 0 1-32-32V128a32 32 0 0 1 32-32z"></path><path fill="currentColor" d="M384 288h256a32 32 0 0 1 32 32v192a32 32 0 0 1-32 32H384a32 32 0 0 1-32-32V320a32 32 0 0 1 32-32zm32 32v128h192V320H416zM288 576h448a32 32 0 0 1 0 64H288a32 32 0 0 1 0-64zm0 128h448a32 32 0 0 1 0 64H288a32 32 0 0 1 0-64z"></path>';
const iconTrophy = '<path fill="currentColor" d="M728.1 392.3c-25.6-25.6-55.3-43.1-88.5-51.9V192h128v-64H512V64h-64v64H288v64h128v148.4c-33.2 8.8-62.9 26.3-88.5 51.9-58.9 58.9-68.4 147.8-26.6 216.5l-47.5 47.5 45.3 45.3 47.5-47.5c20.3 11.2 42.7 18.2 66.8 20.4V896h256V674.5c24.1-2.2 46.5-9.2 66.8-20.4l47.5 47.5 45.3-45.3-47.5-47.5c41.9-68.7 32.4-157.6-26.5-216.5zM544 608H416v-64h128v64zm64-160H352c-4.4 0-8-3.6-8-8V288c0-4.4 3.6-8 8-8h256c4.4 0 8 3.6 8 8v152c0 4.4-3.6 8-8 8z"></path>';
const iconMoney = '<path fill="currentColor" d="M864 128H160C107 128 64 171 64 224v576c0 53 43 96 96 96h704c53 0 96-43 96-96V224c0-53-43-96-96-96zM512 672c-88.4 0-160-71.6-160-160s71.6-160 160-160s160 71.6 160 160s-71.6 160-160 160z"></path><path fill="currentColor" d="M512 448c-35.4 0-64 28.6-64 64s28.6 64 64 64s64-28.6 64-64s-28.6-64-64-64z"></path>';
const iconUser = '<path fill="currentColor" d="M512 512c-79.5 0-144-64.5-144-144s64.5-144 144-144s144 64.5 144 144s-64.5 144-144 144zm0-224c-44.2 0-80 35.8-80 80s35.8 80 80 80s80-35.8 80-80s-35.8-80-80-80z"></path><path fill="currentColor" d="M512 640c-132.3 0-251.3 64-320 160c-6 8.5-1.1 20.3 9.4 20.3h621.2c10.5 0 15.4-11.8 9.4-20.3c-68.7-96-187.7-160-320-160z"></path>';


const knowledgeItems = ref([
  {
    id: 1,
    title: 'MBTI 人格测试 2025新版',
    meta: '1 文档 · 234566 千字符 · 1 关联应用',
    description: 'MBTI（Myers-Briggs Type Indicator）是一种基于荣格心理类型理论的人格测评工具，通过4个维度将人格分为16种类型，广泛应用于职业规划、团队建设、自我认知等领域。',
    addTag: true,
    icon: iconTrophy,
  },
  {
    id: 2,
    title: '大学生日常健身手册',
    meta: '3 文档 · 123456 千字符 · 1 关联应用',
    description: '大学生日常健身是培养终身健康习惯的黄金时期，兼顾时间高效、成本可控、安全可持续三大原则。以下是为大学生量身定制的健身方案，涵盖训练计划、饮食策略、校园资源利用及常见误区规避。',
    options: true,
    icon: iconMoney,
  },
    {
    id: 3,
    title: '青年饮食系列',
    meta: '1 文档 · 1 千字符 · 1 关联应用',
    description: '专为青年群体设计的 「科学饮食四维体系」 ，涵盖营养策略、高效备餐、校园/职场场景适配方案及常见问题破解，帮助你在有限预算与时间内吃出健康活力。',
    options: true,
    icon: iconMoney,
  },
  {
    id: 4,
    title: '高校社交培养',
    meta: '3 文档 · 6 千字符 · 0 关联应用',
    description: '专为高校学生设计的 「三维社交力培养体系」，涵盖基础能力构建、场景化实战策略及可持续社交网络维护方法，帮助你在大学阶段高效建立有价值、低内耗、能反哺成长的人际关系。',
    options: true,
    icon: iconMoney,
  },
  {
    id: 5,
    title: '有效提升财商',
    meta: '1 文档 · 16 千字符 · 0 关联应用',
    description: '提升财商（财务智商）是掌控金钱、规避风险并实现财务自由的核心能力。结合当前经济环境与实用资源，以下是系统化提升路径，涵盖习惯养成、知识积累、工具应用及实战策略。',
    options: true,
    icon: iconMoney,
  },
]);
</script>

<style scoped>
.knowledge-base-page {
  min-height: 100vh;
  padding: 0 20px;
}

.page-header {
  display: flex;
  justify-content: center;
  padding: 20px 0;
}

.header-tabs .el-button {
  margin: 0 15px;
  font-size: 16px;
}

.header-tabs .active-tab {
  border-bottom: 2px solid #409eff;
  color: #409eff;
  border-radius: 0;
}

.page-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px 0;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.content-header h2 {
  font-size: 20px;
  font-weight: 600;
}

.actions {
  display: flex;
  align-items: center;
}

.knowledge-grid {
  margin-top: 20px;
}

.box-card {
  border-radius: 8px;
  height: 220px;
  margin-bottom: 20px;
}

.create-card {
  border: 1px dashed #dcdfe6;
  text-align: left;
}

.create-card-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
}

.add-icon {
  font-size: 40px;
  color: #c0c4cc;
  line-height: 1;
}

.create-card-content h3 {
  font-size: 16px;
  font-weight: 600;
  margin: 10px 0;
}

.create-card-content p {
  font-size: 12px;
  color: #909399;
  margin-bottom: 15px;
}

.item-card {
  position: relative;
  padding-bottom: 40px;
}

.item-card-header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.file-icon {
  width: 40px;
  height: 40px;
  background-color: #eef5ff;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #409eff;
  margin-right: 15px;
}

.file-icon svg {
    width: 24px;
    height: 24px;
}


.item-info h4 {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 200px;
}

.item-info .meta {
  font-size: 12px;
  color: #909399;
  margin: 5px 0 0;
}

.description {
  font-size: 12px;
  color: #606266;
  margin: 10px 0;
  height: 75px; /* Adjust height as needed */
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.item-card-footer {
  position: absolute;
  bottom: 10px;
  left: 20px;
  right: 20px;
  border-top: 1px solid #f0f0f0;
  padding-top: 10px;
}

.add-tag-icon {
    margin-right: 4px;
}
.more-options {
    float: right;
}
</style> 