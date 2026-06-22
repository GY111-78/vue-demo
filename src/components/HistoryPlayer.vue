<script setup>
import { ref, watch, computed, onBeforeUnmount } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  channel: { type: String, default: '' },
  videoSrc: { type: String, default: null },
})

const emit = defineEmits(['close'])

const videoRef = ref(null)
const playing = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const playbackRate = ref(1)
const startTime = ref('')
const endTime = ref('')

const rates = [0.5, 1, 1.5, 2]

const currentTimeDisplay = computed(() => formatTime(currentTime.value))
const durationDisplay = computed(() => formatTime(duration.value))

function formatTime(seconds) {
  if (!seconds || !isFinite(seconds)) return '00:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

// ===== 播放控制 =====
function togglePlay() {
  const v = videoRef.value
  if (!v) return
  if (v.paused) {
    v.play()
    playing.value = true
  } else {
    v.pause()
    playing.value = false
  }
}

function skip(seconds) {
  const v = videoRef.value
  if (!v) return
  v.currentTime = Math.max(0, Math.min(v.duration || Infinity, v.currentTime + seconds))
}

function setRate(rate) {
  const v = videoRef.value
  if (!v) return
  playbackRate.value = rate
  v.playbackRate = rate
}

// ===== 视频事件 =====
function onTimeUpdate() {
  const v = videoRef.value
  if (!v) return
  currentTime.value = v.currentTime
  // 如果设置了结束时间，检查是否到达
  if (endTime.value) {
    const endSec = timeStringToSeconds(endTime.value)
    if (endSec > 0 && v.currentTime >= endSec) {
      v.pause()
      playing.value = false
      v.currentTime = endSec
    }
  }
}

function onLoadedMetadata() {
  const v = videoRef.value
  if (!v) return
  duration.value = v.duration
  currentTime.value = 0
  // 播放
  v.play()
  playing.value = true
}

function onEnded() {
  playing.value = false
}

function timeStringToSeconds(str) {
  if (!str) return 0
  const parts = str.split(':')
  if (parts.length === 2) {
    return parseInt(parts[0]) * 60 + parseInt(parts[1])
  }
  return 0
}

// 时间选择变更
function onStartTimeChange() {
  const v = videoRef.value
  if (!v || !startTime.value) return
  v.currentTime = timeStringToSeconds(startTime.value)
}

// 关闭
function close() {
  const v = videoRef.value
  if (v) {
    v.pause()
    playing.value = false
  }
  emit('close')
}

// 监听 visible 打开时重置
watch(() => props.visible, (val) => {
  if (val) {
    playing.value = false
    currentTime.value = 0
    duration.value = 0
    playbackRate.value = 1
    startTime.value = ''
    endTime.value = ''
  }
})

onBeforeUnmount(() => {
  const v = videoRef.value
  if (v) v.pause()
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="visible" class="history-overlay" @click.self="close">
        <div class="history-modal">
          <!-- 顶部 -->
          <div class="h-top">
            <h3>📼 历史回放 — {{ channel }}</h3>
            <button class="h-close" @click="close">✕</button>
          </div>

          <!-- 视频区 -->
          <div class="h-video-wrap">
            <video
              v-if="videoSrc"
              ref="videoRef"
              :src="videoSrc"
              class="h-video"
              @timeupdate="onTimeUpdate"
              @loadedmetadata="onLoadedMetadata"
              @ended="onEnded"
            ></video>
            <div v-else class="h-no-video">
              <span>📹</span>
              <p>请先加载视频后再打开历史回放</p>
            </div>
          </div>

          <!-- 控制栏 -->
          <div class="h-controls">
            <div class="h-progress">
              <span class="h-time">{{ currentTimeDisplay }}</span>
              <div class="h-slider-bg">
                <div
                  class="h-slider-fill"
                  :style="{ width: duration ? (currentTime / duration * 100) + '%' : '0%' }"
                ></div>
              </div>
              <span class="h-time">{{ durationDisplay }}</span>
            </div>

            <div class="h-buttons">
              <div class="h-btn-group">
                <button @click="skip(-10)" title="后退10秒">⏪ -10s</button>
                <button class="h-play" @click="togglePlay" :disabled="!videoSrc">
                  {{ playing ? '⏸ 暂停' : '▶ 播放' }}
                </button>
                <button @click="skip(10)" title="快进10秒">⏩ +10s</button>
              </div>

              <div class="h-rate-group">
                <span class="h-rate-label">倍速：</span>
                <button
                  v-for="r in rates"
                  :key="r"
                  :class="{ active: playbackRate === r }"
                  @click="setRate(r)"
                >
                  {{ r }}x
                </button>
              </div>

              <div class="h-time-range">
                <label>
                  起：<input type="time" v-model="startTime" step="1" @change="onStartTimeChange" />
                </label>
                <label>
                  止：<input type="time" v-model="endTime" step="1" />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
/* ===== 遮罩 ===== */
.history-overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.history-modal {
  width: 90vw;
  max-width: 1100px;
  max-height: 90vh;
  background: #ffffff;
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
}

/* 顶部 */
.h-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background: #1e293b;
  color: #f1f5f9;
  flex-shrink: 0;
}

.h-top h3 {
  margin: 0;
  font-size: 16px;
}

.h-close {
  background: none;
  border: none;
  color: #94a3b8;
  font-size: 20px;
  cursor: pointer;
  padding: 0 4px;
  transition: color 0.2s;
}

.h-close:hover {
  color: #fff;
}

/* 视频区 */
.h-video-wrap {
  flex: 1;
  min-height: 300px;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.h-video {
  width: 100%;
  max-height: 55vh;
  object-fit: contain;
}

.h-no-video {
  text-align: center;
  color: #6b7280;
}

.h-no-video span {
  font-size: 48px;
  display: block;
  margin-bottom: 10px;
  opacity: 0.5;
}

/* 控制栏 */
.h-controls {
  padding: 14px 20px;
  background: #f8fafc;
  border-top: 1px solid #e5e7eb;
  flex-shrink: 0;
}

.h-progress {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.h-time {
  font-size: 12px;
  color: #374151;
  font-variant-numeric: tabular-nums;
  min-width: 40px;
}

.h-slider-bg {
  flex: 1;
  height: 6px;
  background: #d1d5db;
  border-radius: 3px;
  overflow: hidden;
}

.h-slider-fill {
  height: 100%;
  background: #2563eb;
  border-radius: 3px;
  transition: width 0.2s;
}

.h-buttons {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.h-btn-group {
  display: flex;
  gap: 6px;
}

.h-btn-group button,
.h-rate-group button {
  padding: 6px 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background: #fff;
  color: #374151;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s;
}

.h-btn-group button:hover {
  background: #f3f4f6;
}

.h-btn-group button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.h-btn-group .h-play {
  background: #2563eb;
  color: #fff;
  border-color: #2563eb;
  min-width: 80px;
}

.h-btn-group .h-play:hover {
  background: #1d4ed8;
}

.h-rate-group {
  display: flex;
  align-items: center;
  gap: 4px;
}

.h-rate-label {
  font-size: 12px;
  color: #6b7280;
}

.h-rate-group button.active {
  background: #1e40af;
  color: #fff;
  border-color: #1e40af;
}

.h-time-range {
  display: flex;
  gap: 10px;
}

.h-time-range label {
  font-size: 12px;
  color: #374151;
}

.h-time-range input {
  padding: 4px 6px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 12px;
  margin-left: 4px;
}

/* 过渡 */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
</style>
