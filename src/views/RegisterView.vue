<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 从 sessionStorage 读取采集数据
const captureData = ref(null)
const captureChannel = ref('')
const capturePoint = ref('')
const captureTime = ref('')

onMounted(() => {
  captureData.value = sessionStorage.getItem('capture_data')
  captureChannel.value = sessionStorage.getItem('capture_channel') || route.query.channel || ''
  capturePoint.value = sessionStorage.getItem('capture_point') || route.query.point || ''
  captureTime.value = sessionStorage.getItem('capture_time') || new Date().toLocaleString()
})

// 表单
const form = ref({
  name: '',
  type: '',
  remark: '',
})

const typeOptions = ['安全警示', '设备标识', '区域标识', '其他']

const submitted = ref(false)

function submitForm() {
  if (!form.value.name.trim()) {
    alert('请输入标识名称')
    return
  }
  if (!form.value.type) {
    alert('请选择标识类型')
    return
  }
  // 模拟提交
  submitted.value = true
  // 清除 sessionStorage
  sessionStorage.removeItem('capture_data')
  sessionStorage.removeItem('capture_channel')
  sessionStorage.removeItem('capture_point')
  sessionStorage.removeItem('capture_time')
}

function generateQRCode() {
  if (!form.value.name.trim() || !form.value.type) {
    alert('请先填写标识名称和类型')
    return
  }
  alert(`二维码生成成功！\n标识：${form.value.name}\n类型：${form.value.type}\n（演示模式）`)
}

function goBack() {
  router.push('/')
}
</script>

<template>
  <div class="register-page">
    <!-- 顶部 -->
    <header class="reg-top">
      <button class="back-btn" @click="goBack">← 返回监控</button>
      <h1>元码通 · 标识信息注册</h1>
      <span class="reg-step">采集上传 → 标识注册</span>
    </header>

    <div class="reg-body" v-if="!submitted">
      <!-- 左侧：采集预览 -->
      <div class="reg-preview">
        <h3>📸 采集素材预览</h3>
        <div class="preview-card">
          <img v-if="captureData" :src="captureData" alt="采集截图" class="preview-img" />
          <div v-else class="preview-empty">
            <span>📷</span>
            <p>暂无采集素材</p>
          </div>
        </div>
        <div class="preview-info">
          <div><strong>来源通道：</strong>{{ captureChannel || '—' }}</div>
          <div><strong>监控点位：</strong>{{ capturePoint || '—' }}</div>
          <div><strong>采集时间：</strong>{{ captureTime || '—' }}</div>
        </div>
      </div>

      <!-- 右侧：注册表单 -->
      <div class="reg-form">
        <h3>📋 标识注册信息</h3>

        <div class="form-group">
          <label>标识名称 <span class="required">*</span></label>
          <input
            v-model="form.name"
            type="text"
            placeholder="请输入标识名称，如：1号塔吊安全警示牌"
          />
        </div>

        <div class="form-group">
          <label>标识类型 <span class="required">*</span></label>
          <select v-model="form.type">
            <option value="" disabled>请选择标识类型</option>
            <option v-for="t in typeOptions" :key="t" :value="t">{{ t }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>来源通道</label>
          <input type="text" :value="captureChannel" disabled class="readonly" />
        </div>

        <div class="form-group">
          <label>监控点位</label>
          <input type="text" :value="capturePoint" disabled class="readonly" />
        </div>

        <div class="form-group">
          <label>备注说明</label>
          <textarea v-model="form.remark" placeholder="可选备注信息…" rows="3"></textarea>
        </div>

        <div class="form-actions">
          <button class="btn-submit" @click="submitForm">✅ 提交注册</button>
          <button class="btn-qr" @click="generateQRCode">📋 生成二维码</button>
        </div>
      </div>
    </div>

    <!-- 提交成功 -->
    <div v-else class="reg-success">
      <span class="success-icon">✅</span>
      <h2>注册提交成功！</h2>
      <p>标识 <strong>{{ form.name }}</strong> 已进入审核流程</p>
      <p class="sub-text">类型：{{ form.type }} | 采集点位：{{ capturePoint }}</p>
      <div class="success-actions">
        <button class="btn-submit" @click="goBack">↩ 返回监控</button>
        <button class="btn-qr" @click="submitted = false">📝 继续注册</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ===== 页面 ===== */
.register-page {
  min-height: 100vh;
  background: #f0f2f5;
  display: flex;
  flex-direction: column;
}

/* 顶部 */
.reg-top {
  display: flex;
  align-items: center;
  padding: 0 24px;
  height: 52px;
  background: #1e40af;
  color: #fff;
  gap: 20px;
  flex-shrink: 0;
}

.back-btn {
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.3);
  color: #fff;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  transition: background 0.2s;
}

.back-btn:hover {
  background: rgba(255,255,255,0.25);
}

.reg-top h1 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  flex: 1;
}

.reg-step {
  font-size: 12px;
  color: rgba(255,255,255,0.8);
  background: rgba(255,255,255,0.15);
  padding: 4px 12px;
  border-radius: 12px;
}

/* 主体 */
.reg-body {
  flex: 1;
  display: flex;
  gap: 20px;
  padding: 24px;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* 预览区 */
.reg-preview {
  flex: 1;
  min-width: 0;
}

.reg-preview h3,
.reg-form h3 {
  margin: 0 0 14px;
  font-size: 16px;
  color: #111827;
}

.preview-card {
  background: #1e1e2e;
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 14px;
  min-height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-img {
  width: 100%;
  object-fit: contain;
  max-height: 400px;
}

.preview-empty {
  text-align: center;
  color: #6b7280;
}

.preview-empty span {
  font-size: 48px;
  display: block;
  margin-bottom: 10px;
  opacity: 0.5;
}

.preview-info {
  font-size: 13px;
  color: #4b5563;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.preview-info strong {
  color: #111827;
}

/* 表单 */
.reg-form {
  flex: 1;
  min-width: 0;
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #374151;
}

.required {
  color: #ef4444;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #d1d5db;
  border-radius: 7px;
  font-size: 14px;
  outline: none;
  box-sizing: border-box;
  font-family: inherit;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59,130,246,0.1);
}

.readonly {
  background: #f3f4f6;
  color: #6b7280;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn-submit,
.btn-qr {
  flex: 1;
  padding: 11px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-submit {
  background: #1e40af;
  color: #fff;
}

.btn-submit:hover {
  background: #1e3a8a;
}

.btn-qr {
  background: #fff;
  color: #1e40af;
  border: 2px solid #1e40af;
}

.btn-qr:hover {
  background: #eff6ff;
}

/* 提交成功 */
.reg-success {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
  text-align: center;
}

.success-icon {
  font-size: 56px;
  margin-bottom: 16px;
}

.reg-success h2 {
  margin: 0 0 8px;
  font-size: 22px;
  color: #059669;
}

.reg-success p {
  margin: 0 0 4px;
  color: #4b5563;
  font-size: 15px;
}

.sub-text {
  font-size: 13px !important;
  color: #6b7280 !important;
  margin-bottom: 24px !important;
}

.success-actions {
  display: flex;
  gap: 12px;
}

.success-actions .btn-submit,
.success-actions .btn-qr {
  flex: 1;
  min-width: 140px;
}

/* 响应式 */
@media (max-width: 768px) {
  .reg-body {
    flex-direction: column;
    padding: 16px;
  }

  .reg-top {
    padding: 0 12px;
    height: 44px;
    gap: 10px;
  }

  .reg-top h1 {
    font-size: 14px;
  }
}
</style>
