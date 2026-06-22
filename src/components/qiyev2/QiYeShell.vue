<script setup>
defineProps({
  title: { type: String, required: true },
  icon: { type: String, default: '📦' },
})
</script>

<template>
  <div class="shell-page">
    <div class="shell-header">
      <h2>{{ icon }} {{ title }}</h2>
    </div>
    <div class="shell-body">
      <span class="shell-icon">🚧</span>
      <p class="shell-title">功能开发中</p>
      <p class="shell-desc">该模块正在开发中，请关注后续版本更新。</p>
      <div class="shell-mock-table">
        <p class="mock-hint">— 演示数据预览 —</p>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>名称</th>
              <th>状态</th>
              <th>更新时间</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="i in 4" :key="i">
              <td>{{ i }}</td>
              <td>{{ title }}数据-{{ i }}</td>
              <td><span class="tag green">正常</span></td>
              <td>2024-01-{{ String(10 + i).padStart(2, '0') }} 10:00:00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.shell-page {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.shell-header {
  padding: 18px 24px;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
  flex-shrink: 0;
}
.shell-header h2 {
  margin: 0;
  font-size: 18px;
  color: #111827;
}
.shell-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  text-align: center;
}
.shell-icon {
  font-size: 56px;
  margin-bottom: 14px;
}
.shell-title {
  font-size: 18px;
  font-weight: 600;
  color: #374151;
  margin: 0 0 6px;
}
.shell-desc {
  font-size: 13px;
  color: #9ca3af;
  margin: 0 0 28px;
}
.shell-mock-table {
  width: 100%;
  max-width: 520px;
}
.mock-hint {
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 10px;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
th, td {
  padding: 8px 12px;
  text-align: left;
  border-bottom: 1px solid #f3f4f6;
}
th {
  background: #f9fafb;
  color: #6b7280;
  font-weight: 600;
}
td {
  color: #374151;
}
.tag.green {
  background: #d1fae5;
  color: #065f46;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 600;
}
</style>
