<script setup>
import { ref, reactive, watch } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  visible: { type: Boolean, default: false },
  channel: { type: String, default: '' },
  pointName: { type: String, default: '' },
  imageData: { type: String, default: '' },
})

const emit = defineEmits(['close'])
const router = useRouter()

const templateOptions = ['施工安全标识模板', '设备巡检标识模板', '材料验收标识模板', '区域管控标识模板', '人员资质标识模板']
const typeOptions = ['安全警示', '设备标识', '区域标识', '材料标识', '资质标识']

const form = reactive({
  name: '',
  type: '安全警示',
  template: '施工安全标识模板',
})

const submitting = ref(false)

// 弹窗打开时重置
watch(() => props.visible, (v) => {
  if (v) {
    form.name = `${props.pointName || ''}视频标识`.trim()
    form.type = '安全警示'
    form.template = templateOptions[0]
    submitting.value = false
  }
})

function submitAndGo() {
  if (!form.name.trim()) return alert('请输入标识名称')

  submitting.value = true

  // 打包完整数据到 sessionStorage
  const payload = {
    channel: props.channel,
    pointName: props.pointName,
    imageData: props.imageData,
    name: form.name.trim(),
    type: form.type,
    template: form.template,
    time: new Date().toLocaleString(),
  }
  sessionStorage.setItem('register_payload', JSON.stringify(payload))

  // 跳转元码通平台
  router.push({
    path: '/qiyev2',
    query: { from: 'monitor', submitted: '1' },
  })
}

function cancel() {
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="visible" class="dialog-overlay" @click.self="cancel">
        <div class="dialog-box">
          <h3>📤 采集并上传 — {{ channel }} {{ pointName }}</h3>

          <!-- 采集截图预览 -->
          <div class="preview" v-if="imageData">
            <img :src="imageData" alt="视频截图" />
          </div>
          <div v-else class="preview empty">暂无截图</div>

          <p class="hint">请完善视频标识信息后提交，系统将跳转至元码通平台完成注册。</p>

          <!-- 表单 -->
          <div class="form-g">
            <label>标识名称 <span class="req">*</span></label>
            <input v-model="form.name" placeholder="如：1号塔吊安全警示牌" @keyup.enter="submitAndGo" />
          </div>
          <div class="form-row">
            <div class="form-g">
              <label>标识类型</label>
              <select v-model="form.type">
                <option v-for="t in typeOptions" :key="t" :value="t">{{ t }}</option>
              </select>
            </div>
            <div class="form-g">
              <label>选择模板</label>
              <select v-model="form.template">
                <option v-for="t in templateOptions" :key="t" :value="t">{{ t }}</option>
              </select>
            </div>
          </div>

          <div class="info-row">
            <span>📍 {{ channel }} — {{ pointName }}</span>
            <span>🕐 {{ new Date().toLocaleString() }}</span>
          </div>

          <div class="btns">
            <button class="btn-cancel" @click="cancel" :disabled="submitting">取消</button>
            <button class="btn-submit" @click="submitAndGo" :disabled="submitting">
              {{ submitting ? '跳转中…' : '提交并跳转元码通平台 →' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.dialog-overlay {
  position: fixed; inset: 0; z-index: 30000;
  background: rgba(0,0,0,.45);
  display: flex; align-items: center; justify-content: center;
}
.dialog-box {
  background: #fff; border-radius: 14px; padding: 28px;
  width: 520px; max-width: 94vw; max-height: 90vh; overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0,0,0,.25);
}
.dialog-box h3 {
  margin: 0 0 14px; font-size: 17px; color: #111827;
}
.preview {
  background: #1e1e2e; border-radius: 8px; overflow: hidden;
  margin-bottom: 14px; min-height: 120px;
  display: flex; align-items: center; justify-content: center;
}
.preview img { width: 100%; max-height: 240px; object-fit: contain; display: block; }
.preview.empty { color: #6b7280; font-size: 14px; }
.hint {
  font-size: 13px; color: #6b7280; margin: 0 0 16px;
  background: #f0f9ff; padding: 10px 14px; border-radius: 8px;
  border-left: 3px solid #3b82f6;
}
.form-g { margin-bottom: 14px; }
.form-g label { display: block; font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 4px; }
.form-g .req { color: #ef4444; }
.form-g input, .form-g select {
  width: 100%; padding: 9px 12px; border: 1px solid #d1d5db; border-radius: 7px;
  font-size: 14px; outline: none; box-sizing: border-box;
}
.form-g input:focus, .form-g select:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,.1); }
.form-row { display: flex; gap: 12px; }
.form-row .form-g { flex: 1; }
.info-row {
  display: flex; gap: 16px; font-size: 12px; color: #6b7280;
  margin-bottom: 18px; flex-wrap: wrap;
}
.btns { display: flex; gap: 10px; }
.btn-cancel {
  flex: 1; padding: 11px; border: 1px solid #d1d5db; border-radius: 8px;
  background: #fff; color: #374151; font-size: 14px; font-weight: 600; cursor: pointer;
}
.btn-submit {
  flex: 2; padding: 11px; border: none; border-radius: 8px;
  background: #1e40af; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer;
  transition: background .2s;
}
.btn-submit:hover:not(:disabled) { background: #1e3a8a; }
.btn-submit:disabled { opacity: .6; cursor: not-allowed; }

.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity .2s; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }
</style>
