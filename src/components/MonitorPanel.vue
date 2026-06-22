<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  channel: { type: String, required: true },
  pointName: { type: String, default: '' },
  online: { type: Boolean, default: true },
})

const emit = defineEmits(['open-history', 'switch-camera', 'capture'])

// ===== 状态 =====
const videoSrc = ref(null)
const videoFileName = ref('')
const videoRef = ref(null)
const videoAreaRef = ref(null)
const fileInputRef = ref(null)
const isDragOver = ref(false)
const isFullscreen = ref(false)
const videoError = ref(false)
const videoLoading = ref(false)
const urlInputValue = ref('')
const showUrlInput = ref(false)

const hasVideo = computed(() => !!videoSrc.value)

// ===== 清理旧 URL =====
function revokeUrl() {
  if (videoSrc.value && videoSrc.value.startsWith('blob:')) {
    URL.revokeObjectURL(videoSrc.value)
  }
}

// ===== 加载视频文件 =====
function loadFile(file) {
  if (!file || !file.type.startsWith('video/')) {
    alert('请选择视频文件（mp4, webm 等格式）')
    return
  }
  revokeUrl()
  videoError.value = false
  videoLoading.value = true
  videoFileName.value = file.name
  // 用 setTimeout 确保 v-if 先渲染 video 元素再设 src
  videoSrc.value = URL.createObjectURL(file)
}

// ===== 加载 URL =====
function loadUrl(url) {
  const u = url.trim()
  if (!u) return
  revokeUrl()
  videoError.value = false
  videoLoading.value = true
  videoFileName.value = u.split('/').pop() || '视频流'
  videoSrc.value = u
  showUrlInput.value = false
  urlInputValue.value = ''
}

// ===== 拖拽 =====
function onDrop(e) {
  e.preventDefault()
  isDragOver.value = false
  const file = e.dataTransfer?.files?.[0]
  if (file) loadFile(file)
}
function onDragOver(e) {
  e.preventDefault()
  if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'
  isDragOver.value = true
}
function onDragLeave() { isDragOver.value = false }
function onFileSelect(e) {
  const file = e.target?.files?.[0]
  if (file) loadFile(file)
  e.target.value = ''
}

// ===== 视频事件 =====
function onLoaded() {
  videoLoading.value = false
  videoError.value = false
}
function onVError() {
  videoLoading.value = false
  videoError.value = true
}
function onWaiting() {
  videoLoading.value = true
}

// ===== 按钮 =====
async function toggleFullscreen() {
  const el = videoAreaRef.value
  if (!el) return
  try {
    if (!document.fullscreenElement) {
      await el.requestFullscreen()
      isFullscreen.value = true
    } else {
      await document.exitFullscreen()
    }
  } catch { /* 忽略 */ }
}
function onFSChange() { isFullscreen.value = !!document.fullscreenElement }

function captureAndUpload() {
  const v = videoRef.value
  if (!v || v.readyState < 2) return alert('视频未就绪')
  const c = document.createElement('canvas')
  c.width = v.videoWidth; c.height = v.videoHeight
  c.getContext('2d').drawImage(v, 0, 0)
  const imageData = c.toDataURL('image/jpeg', 0.8)
  // 触发父组件弹窗，由用户完善信息后再跳转
  emit('capture', {
    channel: props.channel,
    pointName: props.pointName,
    imageData,
  })
}

function openHistory() { emit('open-history', { channel: props.channel, videoSrc: videoSrc.value }) }
function openSwitcher() { emit('switch-camera', props.channel) }

// ===== 暴露给父组件 =====
function setSource(s) {
  if (s.file) loadFile(s.file)
  else if (s.url) loadUrl(s.url)
}
defineExpose({ setVideoSource: setSource })

// ===== 生命周期 =====
onMounted(() => document.addEventListener('fullscreenchange', onFSChange))
onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', onFSChange)
  revokeUrl()
})

// 超时兜底：10 秒后强制结束 loading
let loadTimer = null
function startTimer() {
  clearTimeout(loadTimer)
  loadTimer = setTimeout(() => { videoLoading.value = false }, 10000)
}
</script>

<template>
  <div class="panel" :class="{ 'fs': isFullscreen }">
    <!-- 顶栏 -->
    <div v-if="!isFullscreen" class="p-top">
      <span class="ch">{{ channel }}</span>
      <span class="pt">{{ pointName }}</span>
      <span class="dot" :class="online ? 'on' : 'off'"></span>
      <span v-if="videoFileName" class="fn">{{ videoFileName }}</span>
      <span v-if="!online" class="offtag">离线</span>
    </div>

    <!-- 视频区 -->
    <div
      ref="videoAreaRef"
      class="v-zone"
      :class="{ dragover: isDragOver, fs: isFullscreen }"
      @drop="onDrop"
      @dragover="onDragOver"
      @dragleave="onDragLeave"
    >
      <!-- 无视频：拖拽提示 -->
      <div v-if="!hasVideo" class="empty-state" @click="fileInputRef?.click()">
        <span class="empty-icon">📹</span>
        <p class="empty-title">拖拽视频文件到此处</p>
        <p class="empty-sub">或点击选择本地文件 / 输入视频流地址</p>
        <div class="empty-btns">
          <button class="ebtn" @click.stop="fileInputRef?.click()">📁 本地文件</button>
          <button class="ebtn" @click.stop="showUrlInput = !showUrlInput">🔗 视频流地址</button>
        </div>
        <div v-if="showUrlInput" class="url-row" @click.stop>
          <input v-model="urlInputValue" placeholder="输入视频流地址…" @keyup.enter="loadUrl(urlInputValue)" />
          <button @click="loadUrl(urlInputValue)">加载</button>
        </div>
        <input ref="fileInputRef" type="file" accept="video/*" class="hide" @change="onFileSelect" />
      </div>

      <!-- 有视频：播放器 + 错误提示 -->
      <template v-if="hasVideo">
        <video
          ref="videoRef"
          :src="videoSrc"
          class="vid"
          controls
          preload="auto"
          playsinline
          @loadeddata="onLoaded"
          @canplay="onLoaded"
          @playing="onLoaded"
          @waiting="onWaiting"
          @error="onVError"
        ></video>

        <!-- 角落加载提示 -->
        <div v-if="videoLoading && !videoError" class="v-loading">⏳ 加载中…</div>

        <!-- 错误提示（不挡视频控件） -->
        <div v-if="videoError" class="v-error">
          <span>⚠️ 无法播放此视频</span>
          <span class="v-err-hint">请尝试其他格式（推荐 H.264 MP4 或 WebM）</span>
          <button class="ebtn" @click.stop="fileInputRef?.click()">换一个文件</button>
        </div>
      </template>

      <!-- 离线遮罩 -->
      <div v-if="!online && hasVideo" class="v-nosignal">
        <span>📡</span>
        <p>设备离线</p>
      </div>
    </div>

    <!-- 四按钮 -->
    <div v-if="!isFullscreen" class="p-actions">
      <button class="abtn" :disabled="!hasVideo || !online" @click="toggleFullscreen">
        <span>🔲</span><span>全屏查看</span>
      </button>
      <button class="abtn primary" :disabled="!hasVideo" @click="captureAndUpload">
        <span>📤</span><span>采集并上传</span>
      </button>
      <button class="abtn" :disabled="!hasVideo" @click="openHistory">
        <span>📼</span><span>历史回放</span>
      </button>
      <button class="abtn" @click="openSwitcher">
        <span>🔄</span><span>切换画面</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* ===== 面板 ===== */
.panel {
  flex: 1;
  min-width: 0;
  height: 100%;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 1px 4px rgba(0,0,0,.04);
}
.panel.fs {
  position: fixed; inset: 0; z-index: 9999; border-radius: 0;
}

/* ===== 顶栏 ===== */
.p-top {
  display: flex; align-items: center; gap: 8px;
  padding: 8px 14px; background: #f8fafc; border-bottom: 1px solid #e5e7eb; flex-shrink: 0;
  font-size: 12px;
}
.ch { font-weight: 700; color: #2563eb; background: #eff6ff; padding: 2px 10px; border-radius: 4px; }
.pt { color: #374151; font-weight: 500; }
.dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
.dot.on { background: #10b981; box-shadow: 0 0 5px rgba(16,185,129,.4); }
.dot.off { background: #ef4444; }
.fn { flex: 1; color: #6b7280; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; }
.offtag { color: #ef4444; font-weight: 600; }

/* ===== 视频区 ===== */
.v-zone {
  flex: 1; min-height: 0; position: relative;
  background: #e5e7eb; /* 浅灰底，视频加载前可见 */
  overflow: hidden;
  display: flex; align-items: center; justify-content: center;
}
.v-zone.dragover { box-shadow: inset 0 0 0 3px #3b82f6; }
.v-zone.fs { background: #000; }

/* 视频 */
.vid {
  width: 100%; height: 100%;
  object-fit: contain;
  display: block;
  background: #000; /* 视频本身黑底是正常的 */
}

/* 空状态 */
.empty-state {
  text-align: center; padding: 30px; cursor: pointer;
}
.empty-icon { font-size: 44px; display: block; margin-bottom: 10px; opacity: .6; }
.empty-title { font-size: 15px; font-weight: 600; color: #374151; margin: 0 0 4px; }
.empty-sub { font-size: 13px; color: #9ca3af; margin: 0 0 16px; }
.empty-btns { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.ebtn {
  padding: 7px 14px; border: 1px solid #d1d5db; border-radius: 6px;
  background: #fff; color: #374151; font-size: 13px; cursor: pointer; transition: .15s;
}
.ebtn:hover { background: #f3f4f6; border-color: #9ca3af; }
.url-row { margin-top: 12px; display: flex; gap: 6px; }
.url-row input {
  flex: 1; padding: 7px 10px; border: 1px solid #d1d5db; border-radius: 6px;
  font-size: 12px; outline: none;
}
.url-row input:focus { border-color: #3b82f6; }
.url-row button {
  padding: 7px 12px; border: none; border-radius: 6px;
  background: #2563eb; color: #fff; font-size: 12px; cursor: pointer; white-space: nowrap;
}
.hide { display: none; }

/* 加载角标 */
.v-loading {
  position: absolute; top: 10px; left: 10px; z-index: 5;
  background: rgba(0,0,0,.7); color: #fff; padding: 5px 14px;
  border-radius: 14px; font-size: 12px; font-weight: 600;
}

/* 错误提示 */
.v-error {
  position: absolute; bottom: 50px; left: 50%; transform: translateX(-50%); z-index: 5;
  background: rgba(255,255,255,.95); border: 1px solid #fca5a5;
  border-radius: 10px; padding: 14px 18px; text-align: center;
  color: #dc2626; font-size: 13px; font-weight: 600;
  display: flex; flex-direction: column; gap: 4px; align-items: center;
}
.v-err-hint { font-weight: 400; font-size: 11px; color: #6b7280; }

/* 离线遮罩 */
.v-nosignal {
  position: absolute; inset: 0; z-index: 5;
  background: rgba(0,0,0,.6); display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  color: #fff; font-size: 18px; font-weight: 600;
}
.v-nosignal span { font-size: 40px; margin-bottom: 8px; }
.v-nosignal p { margin: 0; }

/* ===== 四按钮 ===== */
.p-actions {
  display: flex; flex-shrink: 0; border-top: 1px solid #e5e7eb;
}
.abtn {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px;
  padding: 8px 4px; border: none; border-right: 1px solid #e5e7eb;
  background: #f9fafb; color: #374151; font-size: 12px; font-weight: 600;
  cursor: pointer; transition: .15s;
}
.abtn:last-child { border-right: none; }
.abtn:hover:not(:disabled) { background: #f3f4f6; }
.abtn:disabled { opacity: .3; cursor: not-allowed; }
.abtn.primary { background: #eff6ff; }
.abtn.primary:hover:not(:disabled) { background: #2563eb; color: #fff; }

/* 响应式 */
@media (max-width: 700px) {
  .abtn { flex: 1 1 50%; }
  .abtn:nth-child(2) { border-right: none; }
}
</style>
