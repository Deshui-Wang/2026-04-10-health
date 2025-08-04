<template>
  <div class="booking-dashboard-container">
    <el-calendar v-model="currentDate">
      <template #date-cell="{ data }">
        <div class="date-cell" :class="{ 'is-selected': isSelected(data) }" @click="handleDateClick(data)">
          <div class="day-number">{{ data.day.split('-').slice(2).join('-') }}</div>
          <div v-if="getAppointmentsForDate(data.day).length > 0" class="appointments-summary">
            <div v-for="app in getAppointmentsForDate(data.day).slice(0, 2)" :key="app.id" class="appointment-item">
              <span class="person">{{ app.person }}</span> - <span class="teacher">{{ app.teacher }}</span>
            </div>
            <div v-if="getAppointmentsForDate(data.day).length > 2" class="more-appointments">
              ...
            </div>
          </div>
        </div>
      </template>
    </el-calendar>

    <el-dialog v-model="dialogVisible" :title="`预约详情 - ${selectedDate}`" width="60%">
      <el-table :data="selectedAppointments" style="width: 100%">
        <el-table-column prop="date" label="预约日期" width="120"></el-table-column>
        <el-table-column prop="person" label="预约人" width="120"></el-table-column>
        <el-table-column prop="teacher" label="测评教师" width="120"></el-table-column>
        <el-table-column prop="description" label="预约简述"></el-table-column>
      </el-table>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { ElCalendar, ElDialog, ElTable, ElTableColumn, ElButton } from 'element-plus';

const currentDate = ref(new Date('2025-08-01')); // 修复：将日历默认定位到有数据的月份
const dialogVisible = ref(false);
const selectedDate = ref('');
const selectedAppointments = ref([]);

// 模拟预约数据
const appointments = ref([
  { id: 1, date: '2025-08-01', person: '刘鹏', teacher: '王启明', description: '初步心理评估' },
  { id: 1, date: '2025-08-01', person: '李亮', teacher: '王启明', description: '初步心理评估' },
  { id: 1, date: '2025-08-01', person: '孙凯', teacher: '王启明', description: '初步心理评估' },
  { id: 1, date: '2025-08-04', person: '张圆圆', teacher: '王启明', description: '初步心理评估' },
  { id: 1, date: '2025-08-05', person: '张圆圆', teacher: '王启明', description: '初步心理评估' },
  { id: 2, date: '2025-08-05', person: '李照', teacher: '王鹏', description: '学业压力咨询' },
  { id: 3, date: '2025-08-08', person: '王训', teacher: '李明艳', description: '职业发展规划' },
  { id: 4, date: '2025-08-11', person: '赵知晓', teacher: '张兆威', description: '情绪管理辅导' },
  { id: 5, date: '2025-08-12', person: '孙空5刘', teacher: '张荀子', description: '人际关系探讨' },
  { id: 6, date: '2025-08-13', person: '周晚悦', teacher: '张力', description: '注意力训练' },
  { id: 5, date: '2025-08-15', person: '孙空5刘', teacher: '张荀子', description: '人际关系探讨' },
  { id: 6, date: '2025-08-15', person: '周晚悦', teacher: '张力', description: '注意力训练' },
  { id: 5, date: '2025-08-18', person: '孙空5刘', teacher: '张荀子', description: '人际关系探讨' },
  { id: 6, date: '2025-08-20', person: '周晚悦', teacher: '张力', description: '注意力训练' },
  { id: 5, date: '2025-08-21', person: '孙空5刘', teacher: '张荀子', description: '人际关系探讨' },
  { id: 6, date: '2025-08-22', person: '周晚悦', teacher: '张力', description: '注意力训练' },
  { id: 5, date: '2025-08-25', person: '孙空5刘', teacher: '张荀子', description: '人际关系探讨' },
  { id: 6, date: '2025-08-25', person: '周晚悦', teacher: '张力', description: '注意力训练' },
  { id: 5, date: '2025-08-26', person: '孙空5刘', teacher: '张荀子', description: '人际关系探讨' },
  { id: 6, date: '2025-08-27', person: '周晚悦', teacher: '张力', description: '注意力训练' },
  { id: 5, date: '2025-08-28', person: '孙空5刘', teacher: '张荀子', description: '人际关系探讨' },
  { id: 6, date: '2025-08-29', person: '周晚悦', teacher: '张力', description: '注意力训练' },
]);

// 修复：简化日期匹配逻辑，直接进行字符串比较
const getAppointmentsForDate = (dateString) => {
  return appointments.value.filter(app => app.date === dateString);
};

const handleDateClick = (data) => {
  const apps = getAppointmentsForDate(data.day);
  if (apps.length > 0) {
    selectedDate.value = data.day;
    selectedAppointments.value = apps;
    dialogVisible.value = true;
  }
};

const isSelected = (data) => {
    return selectedDate.value === data.day;
};

</script>

<style scoped>
.booking-dashboard-container {
  width: 100%;
  height: calc(100vh - 120px); /* 减去导航栏和一些边距的高度 */
  display: flex;
  background-color: #fff;
  padding: 20px;
}

:deep(.el-calendar) {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

:deep(.el-calendar__header) {
  padding: 24px 30px;
  border-bottom: 2px solid #f5f5f5;
  font-size: 18px;
}

:deep(.el-calendar__body) {
  flex-grow: 1;
  padding: 0;
}

:deep(.el-calendar-table) {
  width: 100%;
  height: 100%;
  table-layout: fixed;
}

:deep(.el-calendar-table thead th) {
  padding: 20px 0;
  font-size: 16px;
  color: #666;
  font-weight: 500;
}

:deep(.el-calendar-table tr.el-calendar-table__row) {
  height: calc(100% / 6); /* 动态计算行高 */
}

:deep(.el-calendar-table td) {
  border: 1px solid #f5f5f5;
  vertical-align: top;
}

.date-cell {
  width: 100%;
  height: 100%;
  padding: 8px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: background-color 0.2s;
}

.date-cell:hover {
  background-color: #f5f9f4;
}

.date-cell.is-selected {
    background-color: #e1f3e6;
    border: 2px solid #53af4d;
}

.day-number {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
  text-align: left;
}

.appointments-summary {
  font-size: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;

}

.appointment-item {
  background-color: #e1f3e6;
  color: #53af4d;
  padding: 3px 6px;
  border-radius: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-weight: bold;
}

.more-appointments {
  font-size: 12px;
  color: #999;
  text-align: center;
  margin-top: 4px;
}

</style> 