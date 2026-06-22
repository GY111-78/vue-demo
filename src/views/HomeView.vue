<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import MonitorPanel from '../components/MonitorPanel.vue'
import HistoryPlayer from '../components/HistoryPlayer.vue'
import CameraSwitcher from '../components/CameraSwitcher.vue'
import CaptureUploadDialog from '../components/CaptureUploadDialog.vue'

// ===== 点位配置 =====
const points = reactive({
  A: { name: '1号塔吊', online: true },
  B: { name: '3号基坑', online: true },
})

// ===== 系统时间 =====
const currentTime = ref(new Date().toLocaleTimeString())
let timer = null
onMounted(() => {
  timer = setInterval(() => {
    currentTime.value = new Date().toLocaleTimeString()
  }, 1000)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

// ===== 历史回放弹窗 =====
const historyVisible = ref(false)
const historyChannel = ref('')
const historyVideoSrc = ref(null)

function handleOpenHistory({ channel, videoSrc }) {
  historyChannel.value = channel
  historyVideoSrc.value = videoSrc
  historyVisible.value = true
}

function closeHistory() {
  historyVisible.value = false
}

// ===== 切换画面弹窗 =====
const switcherVisible = ref(false)
const switcherChannel = ref('')
const panelRefs = ref({})

function handleSwitchCamera(channel) {
  switcherChannel.value = channel
  switcherVisible.value = true
}

function handleSwitcherConfirm(result) {
  const refKey = switcherChannel.value
  const panel = panelRefs.value[refKey]
  if (panel && panel.setVideoSource) {
    if (result.type === 'url') {
      panel.setVideoSource({ url: result.url })
    } else if (result.type === 'file') {
      panel.setVideoSource({ file: result.file })
    } else if (result.type === 'preset') {
      // 预设点位：触发文件选择
      alert(`请为 ${result.preset} 选择本地视频文件`)
      // 实际场景中这里可能会导航到对应预设的RTSP流地址
    }
  }
  switcherVisible.value = false
}

function closeSwitcher() {
  switcherVisible.value = false
}

// ===== 采集上传弹窗 =====
const captureVisible = ref(false)
const captureData = ref({ channel: '', pointName: '', imageData: '' })

function handleCapture(payload) {
  captureData.value = payload
  captureVisible.value = true
}

function closeCapture() {
  captureVisible.value = false
}

// 注册 panel ref
function setPanelRef(channel, el) {
  if (el) {
    panelRefs.value[channel] = el
  }
}
</script>

<template>
  <div class="monitor-page">
    <!-- ========== 顶部状态栏 ========== -->
    <header class="top-bar">
      <div class="top-left">
        <h1>🛡️ 元码通 · 施工现场监控</h1>
      </div>
      <div class="top-center">
        <div class="point-info">
          <span class="point-item">
            <span class="p-dot online"></span> 通道 A：{{ points.A.name }}
          </span>
          <span class="point-sep">|</span>
          <span class="point-item">
            <span class="p-dot" :class="points.B.online ? 'online' : 'offline'"></span> 通道 B：{{ points.B.name }}
          </span>
        </div>
      </div>
      <div class="top-right">
        <span class="device-status">
          <span class="ds-dot online"></span> 设备在线
        </span>
        <span class="top-time">{{ currentTime }}</span>
      </div>
    </header>

    <!-- ========== 核心双视频区 ========== -->
    <div class="video-grid">
      <MonitorPanel
        :ref="(el) => setPanelRef('A', el)"
        channel="通道 A"
        :point-name="points.A.name"
        :online="points.A.online"
        @open-history="handleOpenHistory"
        @switch-camera="handleSwitchCamera"
        @capture="handleCapture"
      />
      <MonitorPanel
        :ref="(el) => setPanelRef('B', el)"
        channel="通道 B"
        :point-name="points.B.name"
        :online="points.B.online"
        @open-history="handleOpenHistory"
        @switch-camera="handleSwitchCamera"
        @capture="handleCapture"
      />
    </div>

    <!-- ========== 历史回放弹窗 ========== -->
    <HistoryPlayer
      :visible="historyVisible"
      :channel="historyChannel"
      :video-src="historyVideoSrc"
      @close="closeHistory"
    />

    <!-- ========== 切换画面弹窗 ========== -->
    <CameraSwitcher
      :visible="switcherVisible"
      :channel="switcherChannel"
      @close="closeSwitcher"
      @confirm="handleSwitcherConfirm"
    />

    <!-- ========== 采集上传弹窗 ========== -->
    <CaptureUploadDialog
      :visible="captureVisible"
      :channel="captureData.channel"
      :point-name="captureData.pointName"
      :image-data="captureData.imageData"
      @close="closeCapture"
    />
  </div>
</template>

<style scoped>
/* ===== 页面：100vh 撑满 ===== */
.monitor-page {
  width: 100vw;
  height: 100vh;
  background: #f0f2f5;
  color: #1f2937;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* ===== 顶部状态栏 ===== */
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  height: 48px;
  background: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  flex-shrink: 0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  z-index: 10;
}

.top-left h1 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  color: #111827;
  white-space: nowrap;
}

.top-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.point-info {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 13px;
  color: #4b5563;
}

.point-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.point-sep {
  color: #d1d5db;
}

.p-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.p-dot.online {
  background: #10b981;
  box-shadow: 0 0 5px rgba(16, 185, 129, 0.4);
  animation: dotPulse 2s infinite;
}

.p-dot.offline {
  background: #ef4444;
}

@keyframes dotPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.top-right {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
}

.device-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #059669;
  font-weight: 600;
}

.ds-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.ds-dot.online {
  background: #10b981;
  box-shadow: 0 0 6px rgba(16, 185, 129, 0.5);
  animation: dotPulse 2s infinite;
}

.top-time {
  font-size: 13px;
  color: #374151;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  min-width: 70px;
  text-align: right;
}

/* ===== 双视频网格 ===== */
.video-grid {
  flex: 1;
  display: flex;
  gap: 8px;
  padding: 8px;
  min-height: 0;
}

/* ===== 响应式 ===== */
@media (max-width: 860px) {
  .top-bar {
    flex-wrap: wrap;
    height: auto;
    padding: 8px 12px;
    gap: 6px;
  }

  .top-center {
    order: 3;
    flex-basis: 100%;
    justify-content: flex-start;
  }

  .video-grid {
    flex-direction: column;
  }
}
</style>
