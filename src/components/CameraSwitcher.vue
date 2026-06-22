<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  channel: { type: String, default: '' },
})

const emit = defineEmits(['close', 'confirm'])

const activeTab = ref('preset')
const selectedPreset = ref(null)
const customUrl = ref('')
const fileInputRef = ref(null)
const selectedFile = ref(null)

const presets = [
  { id: 1, label: '施工点位 1 — 塔吊全景', url: '' },
  { id: 2, label: '施工点位 2 — 基坑近景', url: '' },
  { id: 3, label: '施工点位 3 — 材料堆放区', url: '' },
  { id: 4, label: '施工点位 4 — 出入口通道', url: '' },
]

const canConfirm = computed(() => {
  if (activeTab.value === 'preset') return !!selectedPreset.value
  if (activeTab.value === 'url') return !!customUrl.value.trim()
  if (activeTab.value === 'file') return !!selectedFile.value
  return false
})

function selectPreset(preset) {
  selectedPreset.value = preset.id
}

function handleFileSelect(e) {
  const file = e.target?.files?.[0]
  if (file && file.type.startsWith('video/')) {
    selectedFile.value = file
  } else if (file) {
    alert('请选择视频文件')
  }
}

function confirm() {
  if (activeTab.value === 'preset' && selectedPreset.value) {
    const preset = presets.find(p => p.id === selectedPreset.value)
    // 预设点位：使用本地文件选择器
    emit('confirm', { type: 'preset', preset: preset.label })
  } else if (activeTab.value === 'url') {
    emit('confirm', { type: 'url', url: customUrl.value.trim() })
  } else if (activeTab.value === 'file' && selectedFile.value) {
    emit('confirm', { type: 'file', file: selectedFile.value })
  }
}

function close() {
  activeTab.value = 'preset'
  selectedPreset.value = null
  customUrl.value = ''
  selectedFile.value = null
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="visible" class="switcher-overlay" @click.self="close">
        <div class="switcher-modal">
          <div class="s-top">
            <h3>🔄 切换画面 — {{ channel }}</h3>
            <button class="s-close" @click="close">✕</button>
          </div>

          <!-- Tab 切换 -->
          <div class="s-tabs">
            <button :class="{ active: activeTab === 'preset' }" @click="activeTab = 'preset'">
              预设点位
            </button>
            <button :class="{ active: activeTab === 'url' }" @click="activeTab = 'url'">
              自定义链接
            </button>
            <button :class="{ active: activeTab === 'file' }" @click="activeTab = 'file'">
              本地文件
            </button>
          </div>

          <!-- 内容区 -->
          <div class="s-body">
            <!-- 预设点位 -->
            <div v-if="activeTab === 'preset'" class="preset-list">
              <div
                v-for="p in presets"
                :key="p.id"
                class="preset-item"
                :class="{ selected: selectedPreset === p.id }"
                @click="selectPreset(p)"
              >
                <span class="preset-icon">📍</span>
                <span>{{ p.label }}</span>
                <span v-if="selectedPreset === p.id" class="check">✓</span>
              </div>
            </div>

            <!-- 自定义链接 -->
            <div v-if="activeTab === 'url'" class="url-section">
              <p class="s-hint">输入局域网视频流地址</p>
              <input
                v-model="customUrl"
                type="text"
                placeholder="例如：http://192.168.1.100:8080/video 或 rtsp://..."
                class="s-input"
                @keyup.enter="confirm"
              />
            </div>

            <!-- 本地文件 -->
            <div v-if="activeTab === 'file'" class="file-section">
              <p class="s-hint">选择本地视频文件进行切换</p>
              <div class="file-drop" @click="fileInputRef?.click()">
                <span v-if="selectedFile">📁 {{ selectedFile.name }}</span>
                <span v-else>📁 点击选择视频文件</span>
              </div>
              <input
                ref="fileInputRef"
                type="file"
                accept="video/*"
                class="hidden-input"
                @change="handleFileSelect"
              />
            </div>
          </div>

          <!-- 底部 -->
          <div class="s-footer">
            <button class="s-btn-cancel" @click="close">取消</button>
            <button class="s-btn-confirm" :disabled="!canConfirm" @click="confirm">确认切换</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* 遮罩 */
.switcher-overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
}

.switcher-modal {
  width: 460px;
  max-width: 92vw;
  max-height: 80vh;
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
}

/* 顶部 */
.s-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background: #1e40af;
  color: #fff;
  flex-shrink: 0;
}

.s-top h3 {
  margin: 0;
  font-size: 15px;
}

.s-close {
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  font-size: 20px;
  cursor: pointer;
}

.s-close:hover {
  color: #fff;
}

/* Tabs */
.s-tabs {
  display: flex;
  border-bottom: 2px solid #e5e7eb;
  flex-shrink: 0;
}

.s-tabs button {
  flex: 1;
  padding: 12px;
  border: none;
  background: #f9fafb;
  color: #6b7280;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
}

.s-tabs button.active {
  color: #1e40af;
  background: #fff;
  border-bottom-color: #1e40af;
}

/* 内容 */
.s-body {
  padding: 18px;
  flex: 1;
  overflow-y: auto;
}

.s-hint {
  margin: 0 0 12px;
  font-size: 13px;
  color: #6b7280;
}

/* 预设列表 */
.preset-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.preset-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #374151;
  transition: all 0.15s;
}

.preset-item:hover {
  border-color: #93c5fd;
  background: #eff6ff;
}

.preset-item.selected {
  border-color: #2563eb;
  background: #dbeafe;
}

.preset-icon {
  font-size: 18px;
}

.check {
  margin-left: auto;
  color: #2563eb;
  font-weight: 700;
}

/* URL 输入 */
.s-input {
  width: 100%;
  padding: 10px 14px;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font-size: 13px;
  outline: none;
  box-sizing: border-box;
}

.s-input:focus {
  border-color: #3b82f6;
}

/* 文件选择 */
.file-drop {
  padding: 28px;
  border: 2px dashed #d1d5db;
  border-radius: 10px;
  text-align: center;
  cursor: pointer;
  color: #6b7280;
  font-size: 14px;
  transition: all 0.2s;
}

.file-drop:hover {
  border-color: #93c5fd;
  background: #f8faff;
  color: #1e40af;
}

.hidden-input {
  display: none;
}

/* 底部按钮 */
.s-footer {
  display: flex;
  gap: 10px;
  padding: 14px 18px;
  border-top: 1px solid #e5e7eb;
  flex-shrink: 0;
}

.s-btn-cancel {
  flex: 1;
  padding: 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  color: #374151;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.s-btn-cancel:hover {
  background: #f3f4f6;
}

.s-btn-confirm {
  flex: 2;
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #1e40af;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.s-btn-confirm:hover:not(:disabled) {
  background: #1e3a8a;
}

.s-btn-confirm:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* 过渡 */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
