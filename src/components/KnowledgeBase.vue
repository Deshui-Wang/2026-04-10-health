<template>
  <div class="knowledge-base-page">

    <div class="page-content">
      <div class="content-header">
        <h2>知识库</h2>
        <div class="actions">
          <el-checkbox>所有知识库</el-checkbox>
          <el-select placeholder="全部标签" style="width: 120px; margin-left: 12px;">
            <!-- <el-option label="标签1" value="1"></el-option> -->
          </el-select>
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
                <el-button text v-else-if="item.options" class="more-options">
                  ...
                </el-button>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { ElRow, ElCol, ElCard, ElButton, ElLink, ElCheckbox, ElSelect, ElInput } from 'element-plus';

const knowledgeItems = ref([
  {
    id: 1,
    title: 'MBTI 人格测试 2025新版',
    meta: '1 文档 · 234566 千字符 · 1 关联应用',
    description: 'MBTI（Myers-Briggs Type Indicator）是一种基于荣格心理类型理论的人格测评工具，通过4个维度将人格分为16种类型，广泛应用于职业规划、团队建设、自我认知等领域。',
    addTag: true,
  },
  {
    id: 2,
    title: '大学生日常健身手册',
    meta: '3 文档 · 123456 千字符 · 1 关联应用',
    description: '大学生日常健身是培养终身健康习惯的黄金时期，兼顾时间高效、成本可控、安全可持续三大原则。以下是为大学生量身定制的健身方案，涵盖训练计划、饮食策略、校园资源利用及常见误区规避。',
    options: true,
  },
    {
    id: 3,
    title: '青年饮食系列',
    meta: '1 文档 · 1 千字符 · 1 关联应用',
    description: '专为青年群体设计的 「科学饮食四维体系」 ，涵盖营养策略、高效备餐、校园/职场场景适配方案及常见问题破解，帮助你在有限预算与时间内吃出健康活力。',
    options: true,
  },
  {
    id: 4,
    title: '高校社交培养',
    meta: '3 文档 · 6 千字符 · 0 关联应用',
    description: '专为高校学生设计的 「三维社交力培养体系」，涵盖基础能力构建、场景化实战策略及可持续社交网络维护方法，帮助你在大学阶段高效建立有价值、低内耗、能反哺成长的人际关系。',
    options: true,
  },
  {
    id: 5,
    title: '有效提升财商',
    meta: '1 文档 · 16 千字符 · 0 关联应用',
    description: '提升财商（财务智商）是掌控金钱、规避风险并实现财务自由的核心能力。结合当前经济环境与实用资源，以下是系统化提升路径，涵盖习惯养成、知识积累、工具应用及实战策略。',
    options: true,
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