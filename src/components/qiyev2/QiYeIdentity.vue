<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// ===== 模拟数据 =====
const identities = ref([
  { id: 1, handle: '88.550.xxx/product001', name: '1号塔吊安全警示牌', type: '安全警示',
    template: '施工安全标识模板', prefix: '88.550', videoFile: 'tower_crane_a.mp4', videoThumb: '',
    registerTime: '2024-01-15 14:30:22', encrypted: true, fields: { location: 'A区1号塔吊', inspector: '张管理' } },
  { id: 2, handle: '88.550.xxx/product002', name: '3号基坑围挡标识', type: '区域标识',
    template: '区域管控标识模板', prefix: '88.550', videoFile: 'pit_3.mp4', videoThumb: '',
    registerTime: '2024-01-15 15:10:05', encrypted: true, fields: { location: 'B区3号基坑', inspector: '李操作' } },
  { id: 3, handle: '88.550.xxx/product003', name: '材料堆放区验收牌', type: '材料标识',
    template: '材料验收标识模板', prefix: '88.550', videoFile: 'material_area.mp4', videoThumb: '',
    registerTime: '2024-01-14 09:45:00', encrypted: true, fields: { location: 'C区材料场', inspector: '王监理' } },
  { id: 4, handle: '88.550.xxx/product004', name: '2号塔吊设备巡检牌', type: '设备标识',
    template: '设备巡检标识模板', prefix: '88.550', videoFile: 'tower_crane_b.mp4', videoThumb: '',
    registerTime: '2024-01-14 11:20:00', encrypted: true, fields: { location: 'D区2号塔吊', inspector: '赵工' } },
  { id: 5, handle: '88.551.xxx/product005', name: '监理单位资质标识', type: '资质标识',
    template: '人员资质标识模板', prefix: '88.551', videoFile: '', videoThumb: '',
    registerTime: '2024-01-13 16:00:00', encrypted: false, fields: { location: '办公室', inspector: '孙监理' } },
  { id: 6, handle: '88.550.xxx/product006', name: '出入口安全通道标识', type: '安全警示',
    template: '施工安全标识模板', prefix: '88.550', videoFile: 'entrance.mp4', videoThumb: '',
    registerTime: '2024-01-13 08:30:00', encrypted: true, fields: { location: '工地主出入口', inspector: '张管理' } },
  { id: 7, handle: '88.552.xxx/product007', name: '配电箱安全标识', type: '安全警示',
    template: '施工安全标识模板', prefix: '88.552', videoFile: 'power_box.mp4', videoThumb: '',
    registerTime: '2024-01-12 14:00:00', encrypted: true, fields: { location: 'E区配电房', inspector: '钱电工' } },
  { id: 8, handle: '88.550.xxx/product008', name: '钢筋加工区标识', type: '区域标识',
    template: '区域管控标识模板', prefix: '88.550', videoFile: '', videoThumb: '',
    registerTime: '2024-01-12 10:00:00', encrypted: false, fields: { location: 'F区加工棚', inspector: '李操作' } },
])

// ===== 搜索 & 分页 =====
const searchKeyword = ref('')
const filterType = ref('')
const currentPage = ref(1)
const pageSize = 8
const selectedIds = ref(new Set())

const filteredData = computed(() => {
  let list = identities.value
  if (searchKeyword.value) {
    const kw = searchKeyword.value.toLowerCase()
    list = list.filter(r => r.name.toLowerCase().includes(kw) || r.handle.toLowerCase().includes(kw))
  }
  if (filterType.value) {
    list = list.filter(r => r.type === filterType.value)
  }
  return list
})
const totalPages = computed(() => Math.ceil(filteredData.value.length / pageSize))
const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredData.value.slice(start, start + pageSize)
})
const allSelected = computed({
  get: () => pagedData.value.length > 0 && pagedData.value.every(r => selectedIds.value.has(r.id)),
  set: (v) => {
    pagedData.value.forEach(r => {
      if (v) selectedIds.value.add(r.id)
      else selectedIds.value.delete(r.id)
    })
  }
})
function toggleSelect(id) {
  if (selectedIds.value.has(id)) selectedIds.value.delete(id)
  else selectedIds.value.add(id)
}

// ===== 弹窗控制 =====
const showRegister = ref(false)
const showBatch = ref(false)
const showQR = ref(false)
const showEdit = ref(false)
const qrTarget = ref(null)
const editTarget = ref(null)
const registerForm = reactive({ name: '', type: '', template: '', videoFile: null, videoName: '' })
const batchFiles = ref([])

// ===== 模板选项 =====
const templateOptions = ['施工安全标识模板', '设备巡检标识模板', '材料验收标识模板', '区域管控标识模板', '人员资质标识模板']
const typeOptions = ['安全警示', '设备标识', '区域标识', '材料标识', '资质标识']

// ===== 从监控页带入的素材 =====
const capturedImage = ref(null)
const capturedChannel = ref('')
const capturedPoint = ref('')
const capturedTime = ref('')
const capturedName = ref('')
const capturedType = ref('')
const capturedTemplate = ref('')

function loadCapturedData() {
  // 优先读取完整注册 payload（从 CaptureUploadDialog 提交）
  const raw = sessionStorage.getItem('register_payload')
  if (raw) {
    try {
      const p = JSON.parse(raw)
      capturedImage.value = p.imageData || ''
      capturedChannel.value = p.channel || ''
      capturedPoint.value = p.pointName || ''
      capturedTime.value = p.time || ''
      capturedName.value = p.name || ''
      capturedType.value = p.type || '安全警示'
      capturedTemplate.value = p.template || templateOptions[0]
      // 清除已读
      sessionStorage.removeItem('register_payload')
      return
    } catch { /* ignore */ }
  }
  // 兼容旧 sessionStorage key
  capturedImage.value = sessionStorage.getItem('capture_data')
  capturedChannel.value = sessionStorage.getItem('capture_channel') || ''
  capturedPoint.value = sessionStorage.getItem('capture_point') || ''
  capturedTime.value = sessionStorage.getItem('capture_time') || ''
  capturedName.value = ''
  capturedType.value = '安全警示'
  capturedTemplate.value = templateOptions[0]
}

// ===== 新增注册 =====
function openRegister() {
  loadCapturedData()
  if (capturedImage.value || route.query.from === 'monitor') {
    registerForm.name = capturedName.value || `${capturedPoint.value || route.query.point || ''}视频标识`.trim()
    registerForm.type = capturedType.value
    registerForm.template = capturedTemplate.value
    registerForm.videoName = `来自 ${capturedChannel.value || route.query.channel || ''} 的采集素材`
  } else {
    Object.assign(registerForm, { name: '', type: '', template: templateOptions[0], videoFile: null, videoName: '' })
  }
  showRegister.value = true
}

function handleRegFile(e) {
  const f = e.target?.files?.[0]
  if (f) { registerForm.videoFile = f; registerForm.videoName = f.name }
}

function submitRegister() {
  if (!registerForm.name.trim()) return alert('请输入标识名称')
  const seq = identities.value.length + 1
  const handle = `88.550.xxx/product${String(seq).padStart(3, '0')}`
  identities.value.unshift({
    id: Date.now(), handle, name: registerForm.name, type: registerForm.type || '安全警示',
    template: registerForm.template, prefix: '88.550',
    videoFile: registerForm.videoName || '', videoThumb: '',
    registerTime: new Date().toLocaleString(), encrypted: true,
    fields: { location: '待填写', inspector: '当前用户' },
  })
  showRegister.value = false
  alert(`✅ 标识注册成功！\nHandle 编码：${handle}\n数据已 AES 加密存储，公开字段已同步至二级节点`)
}

// ===== 批量注册 =====
function openBatch() { batchFiles.value = []; showBatch.value = true }
function handleBatchFiles(e) {
  batchFiles.value = Array.from(e.target?.files || []).filter(f => f.type.startsWith('video/'))
    .map(f => ({ name: f.name, file: f }))
}
function submitBatch() {
  if (!batchFiles.value.length) return alert('请选择视频文件')
  batchFiles.value.forEach((f, i) => {
    const seq = identities.value.length + 1 + i
    identities.value.unshift({
      id: Date.now() + i, handle: `88.550.xxx/product${String(seq).padStart(3, '0')}`,
      name: f.name.replace(/\.[^.]+$/, '') + ' 批量标识', type: '安全警示',
      template: templateOptions[0], prefix: '88.550', videoFile: f.name, videoThumb: '',
      registerTime: new Date().toLocaleString(), encrypted: true,
      fields: { location: '批量导入', inspector: '当前用户' },
    })
  })
  showBatch.value = false
  alert(`✅ 批量注册完成！共生成 ${batchFiles.value.length} 个标识及对应二维码`)
}

// ===== 二维码 =====
function openQR(row) { qrTarget.value = row; showQR.value = true }
function downloadQR() {
  const canvas = document.getElementById('qrCanvas')
  if (!canvas) return
  const link = document.createElement('a')
  link.download = `QR_${qrTarget.value?.handle || 'code'}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

// QR Canvas 绘制
function drawQR() {
  const canvas = document.getElementById('qrCanvas')
  if (!canvas || !qrTarget.value) return
  const ctx = canvas.getContext('2d')
  const size = 200; canvas.width = size; canvas.height = size
  // 背景
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size)
  // 模拟二维码图案（简化：格子 + 定位图案）
  const module = size / 25
  ctx.fillStyle = '#000'
  // 三个定位图案（7x7）
  drawFinder(ctx, 0, 0, module)
  drawFinder(ctx, size - 7 * module, 0, module)
  drawFinder(ctx, 0, size - 7 * module, module)
  // 随机数据区
  const seed = (qrTarget.value.handle || 'test').split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  for (let r = 0; r < 25; r++) {
    for (let c = 0; c < 25; c++) {
      if ((r < 8 && c < 8) || (r < 8 && c > 16) || (r > 16 && c < 8)) continue
      if (((seed * (r + 1) * (c + 1)) % 7) < 3) {
        ctx.fillRect(c * module, r * module, module, module)
      }
    }
  }
}

function finder(ctx, x, y, m) {
  ctx.fillRect(x, y, 7 * m, m)
  ctx.fillRect(x, y, m, 7 * m)
  ctx.fillRect(x + 6 * m, y, m, 7 * m)
  ctx.fillRect(x, y + 6 * m, 7 * m, m)
  ctx.fillRect(x + 2 * m, y + 2 * m, 3 * m, 3 * m)
}

// ===== 编辑 =====
const editForm = reactive({ name: '', type: '', template: '' })
function openEdit(row) { editTarget.value = row; Object.assign(editForm, { name: row.name, type: row.type, template: row.template }); showEdit.value = true }
function submitEdit() {
  if (!editTarget.value) return
  Object.assign(editTarget.value, { name: editForm.name, type: editForm.type, template: editForm.template })
  showEdit.value = false
  alert('✅ 标识信息已更新，二维码绑定数据已同步')
}

// ===== 删除 =====
function deleteOne(row) {
  if (confirm(`确认删除标识「${row.name}」？删除后二维码将失效。`)) {
    identities.value = identities.value.filter(r => r.id !== row.id)
    selectedIds.value.delete(row.id)
  }
}
function batchDelete() {
  if (!selectedIds.value.size) return alert('请先勾选要删除的标识')
  if (confirm(`确认删除选中的 ${selectedIds.value.size} 条标识？`)) {
    identities.value = identities.value.filter(r => !selectedIds.value.has(r.id))
    selectedIds.value.clear()
  }
}

// ===== 从监控跳转自动打开注册 =====
onMounted(() => {
  if (route.query.from === 'monitor') openRegister()
})
</script>

<template>
  <div class="module-page">
    <!-- 工具栏 -->
    <div class="page-toolbar">
      <h2>🏷️ 标识信息管理</h2>
      <div class="toolbar-btns">
        <button class="btn-primary" @click="openRegister">+ 新增注册</button>
        <button class="btn-outline" @click="openBatch">📦 批量导入</button>
        <button class="btn-danger-outline" :disabled="!selectedIds.size" @click="batchDelete">
          🗑 批量删除 ({{ selectedIds.size }})
        </button>
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-bar">
      <input v-model="searchKeyword" placeholder="🔍 搜索标识名称/编码…" class="search-input" @keyup.enter="currentPage=1" />
      <select v-model="filterType" @change="currentPage=1">
        <option value="">全部类型</option>
        <option v-for="t in typeOptions" :key="t" :value="t">{{ t }}</option>
      </select>
      <button class="btn-sm" @click="searchKeyword=''; filterType=''; currentPage=1">重置</button>
    </div>

    <!-- 数据表格 -->
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th style="width:36px"><input type="checkbox" v-model="allSelected" /></th>
            <th>标识编码 (Handle)</th>
            <th>标识名称</th>
            <th>类型</th>
            <th>所属模板</th>
            <th>视频素材</th>
            <th>企业前缀</th>
            <th>加密</th>
            <th>注册时间</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in pagedData" :key="row.id">
            <td><input type="checkbox" :checked="selectedIds.has(row.id)" @change="toggleSelect(row.id)" /></td>
            <td><code class="handle-code">{{ row.handle }}</code></td>
            <td><strong>{{ row.name }}</strong></td>
            <td><span class="tag blue">{{ row.type }}</span></td>
            <td>{{ row.template }}</td>
            <td>
              <span v-if="row.videoFile" class="video-tag">▶️ {{ row.videoFile }}</span>
              <span v-else class="no-video">—</span>
            </td>
            <td><code>{{ row.prefix }}</code></td>
            <td>
              <span v-if="row.encrypted" class="tag green">🔒 AES</span>
              <span v-else class="tag gray">明文</span>
            </td>
            <td>{{ row.registerTime }}</td>
            <td class="actions-col">
              <button class="btn-sm" @click="openEdit(row)">编辑</button>
              <button class="btn-sm" @click="openQR(row)">二维码</button>
              <button class="btn-sm danger" @click="deleteOne(row)">删除</button>
            </td>
          </tr>
          <tr v-if="!pagedData.length">
            <td colspan="10" class="empty-row">暂无数据</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 分页 -->
    <div class="pager">
      共 {{ filteredData.length }} 条
      <button :disabled="currentPage <= 1" @click="currentPage--">◀</button>
      <span>{{ currentPage }} / {{ totalPages || 1 }}</span>
      <button :disabled="currentPage >= totalPages" @click="currentPage++">▶</button>
    </div>

    <!-- ====== 新增注册弹窗 ====== -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showRegister" class="modal-overlay" @click.self="showRegister = false">
          <div class="modal-box wide">
            <h3>📤 视频标识注册</h3>

            <!-- 监控页带入的采集素材预览 -->
            <div v-if="capturedImage" class="capture-preview">
              <img :src="capturedImage" alt="采集截图" />
              <div class="capture-meta">
                <span>📷 来源：{{ capturedChannel }} — {{ capturedPoint }}</span>
                <span>🕐 采集时间：{{ capturedTime }}</span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-g">
                <label>标识名称 *</label>
                <input v-model="registerForm.name" placeholder="如：1号塔吊安全警示牌" />
              </div>
              <div class="form-g">
                <label>标识类型</label>
                <select v-model="registerForm.type">
                  <option v-for="t in typeOptions" :key="t" :value="t">{{ t }}</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-g">
                <label>选择模板</label>
                <select v-model="registerForm.template">
                  <option v-for="t in templateOptions" :key="t" :value="t">{{ t }}</option>
                </select>
              </div>
              <div class="form-g">
                <label>视频素材</label>
                <div class="file-upload">
                  <input type="file" accept="video/*" @change="handleRegFile" id="reg-file" />
                  <label for="reg-file" class="file-label">{{ registerForm.videoName || '点击选择视频文件…' }}</label>
                </div>
              </div>
            </div>
            <div class="encrypt-hint">🔒 提交后数据将进行 AES 加密存储，公开字段自动同步至二级节点</div>
            <div class="modal-btns">
              <button class="btn-default" @click="showRegister = false">取消</button>
              <button class="btn-primary" @click="submitRegister">提交注册</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- ====== 批量导入弹窗 ====== -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showBatch" class="modal-overlay" @click.self="showBatch = false">
          <div class="modal-box">
            <h3>📦 批量标识注册</h3>
            <p class="modal-desc">选择多段工地视频，系统将批量生成唯一标识与二维码。</p>
            <div class="form-g">
              <label>选择视频文件（可多选）</label>
              <input type="file" accept="video/*" multiple @change="handleBatchFiles" />
            </div>
            <div v-if="batchFiles.length" class="batch-list">
              <div v-for="(f, i) in batchFiles" :key="i" class="batch-item">
                <span>🎬</span> {{ f.name }}
              </div>
            </div>
            <div class="modal-btns">
              <button class="btn-default" @click="showBatch = false">取消</button>
              <button class="btn-primary" @click="submitBatch">批量注册 ({{ batchFiles.length }})</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- ====== 二维码弹窗 ====== -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showQR" class="modal-overlay" @click.self="showQR = false">
          <div class="modal-box qr-modal" @vue:mounted="drawQR" @vue:updated="drawQR">
            <h3>📱 标识二维码</h3>
            <div class="qr-info">
              <p><strong>标识名称：</strong>{{ qrTarget?.name }}</p>
              <p><strong>Handle：</strong><code>{{ qrTarget?.handle }}</code></p>
            </div>
            <div class="qr-canvas-wrap">
              <canvas id="qrCanvas"></canvas>
            </div>
            <p class="qr-hint">扫码可解析查看标识绑定的视频素材与业务信息</p>
            <div class="modal-btns">
              <button class="btn-default" @click="showQR = false">关闭</button>
              <button class="btn-primary" @click="downloadQR">📥 下载二维码</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- ====== 编辑弹窗 ====== -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showEdit" class="modal-overlay" @click.self="showEdit = false">
          <div class="modal-box">
            <h3>✏️ 编辑标识信息</h3>
            <div class="form-g"><label>标识名称</label><input v-model="editForm.name" /></div>
            <div class="form-g">
              <label>标识类型</label>
              <select v-model="editForm.type"><option v-for="t in typeOptions" :key="t" :value="t">{{ t }}</option></select>
            </div>
            <div class="form-g">
              <label>所属模板</label>
              <select v-model="editForm.template"><option v-for="t in templateOptions" :key="t" :value="t">{{ t }}</option></select>
            </div>
            <div class="encrypt-hint">修改后自动同步更新二维码绑定数据，仅公开字段同步至二级节点</div>
            <div class="modal-btns">
              <button class="btn-default" @click="showEdit = false">取消</button>
              <button class="btn-primary" @click="submitEdit">保存修改</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.module-page { height: 100%; display: flex; flex-direction: column; }

/* Toolbar */
.page-toolbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; border-bottom: 1px solid #e5e7eb; background: #fff; flex-shrink: 0; flex-wrap: wrap; gap: 10px; }
.page-toolbar h2 { margin: 0; font-size: 18px; }
.toolbar-btns { display: flex; gap: 8px; flex-wrap: wrap; }

/* Filter */
.filter-bar { display: flex; gap: 8px; padding: 10px 24px; background: #f9fafb; border-bottom: 1px solid #e5e7eb; flex-shrink: 0; align-items: center; }
.search-input { flex: 1; max-width: 280px; padding: 7px 12px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 13px; outline: none; }
.search-input:focus { border-color: #3b82f6; }
.filter-bar select { padding: 7px 10px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 13px; }

/* Table */
.table-wrap { flex: 1; overflow: auto; padding: 8px 24px; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { padding: 10px 10px; text-align: left; border-bottom: 1px solid #f3f4f6; white-space: nowrap; }
th { background: #f9fafb; color: #6b7280; font-weight: 600; position: sticky; top: 0; z-index: 1; }
td { color: #374151; }
tr:hover td { background: #fafbfc; }
.handle-code { font-size: 11px; background: #f3f4f6; padding: 2px 6px; border-radius: 3px; color: #1e40af; }
.actions-col { white-space: nowrap; }
.empty-row { text-align: center; color: #9ca3af; padding: 40px !important; }

/* Tags */
.tag { padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 600; }
.tag.blue { background: #dbeafe; color: #1e40af; }
.tag.green { background: #d1fae5; color: #065f46; }
.tag.gray { background: #f3f4f6; color: #6b7280; }
.video-tag { color: #2563eb; font-size: 12px; cursor: default; }
.no-video { color: #d1d5db; }

/* Pager */
.pager { display: flex; align-items: center; gap: 10px; padding: 12px 24px; border-top: 1px solid #e5e7eb; font-size: 13px; color: #6b7280; flex-shrink: 0; }
.pager button { padding: 4px 10px; border: 1px solid #d1d5db; border-radius: 4px; background: #fff; cursor: pointer; }
.pager button:disabled { opacity: 0.4; cursor: not-allowed; }

/* Buttons */
.btn-primary { background: #1e40af; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
.btn-outline { background: #fff; color: #1e40af; border: 1px solid #1e40af; padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
.btn-danger-outline { background: #fff; color: #ef4444; border: 1px solid #fca5a5; padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
.btn-danger-outline:disabled { opacity: 0.35; cursor: not-allowed; }
.btn-default { background: #fff; color: #374151; border: 1px solid #d1d5db; padding: 8px 16px; border-radius: 6px; font-size: 13px; cursor: pointer; }
.btn-sm { padding: 4px 10px; border: 1px solid #d1d5db; border-radius: 4px; background: #fff; font-size: 12px; cursor: pointer; margin-right: 2px; }
.btn-sm.danger { color: #ef4444; border-color: #fca5a5; }
.btn-sm.danger:hover { background: #fef2f2; }

/* Modal */
.modal-overlay { position: fixed; inset: 0; z-index: 20000; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; }
.modal-box { background: #fff; border-radius: 12px; padding: 24px; width: 460px; max-width: 94vw; max-height: 85vh; overflow-y: auto; box-shadow: 0 20px 60px rgba(0,0,0,0.2); }
.modal-box.wide { width: 600px; }
.modal-box h3 { margin: 0 0 16px; font-size: 16px; }
.modal-desc { font-size: 13px; color: #6b7280; margin: 0 0 14px; }
.form-row { display: flex; gap: 14px; }
.form-row .form-g { flex: 1; }
.form-g { margin-bottom: 14px; }
.form-g label { display: block; font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 4px; }
.form-g input, .form-g select { width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 13px; outline: none; box-sizing: border-box; }
.form-g input:focus, .form-g select:focus { border-color: #3b82f6; }
.file-upload { position: relative; }
.file-upload input[type="file"] { display: none; }
.file-label { display: block; padding: 8px 12px; border: 1px dashed #d1d5db; border-radius: 6px; cursor: pointer; color: #6b7280; font-size: 13px; text-align: center; transition: border-color 0.2s; }
.file-label:hover { border-color: #3b82f6; color: #1e40af; }
.capture-preview { margin-bottom: 16px; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; background: #f9fafb; }
.capture-preview img { width: 100%; max-height: 200px; object-fit: contain; display: block; background: #000; }
.capture-meta { display: flex; gap: 16px; padding: 8px 12px; font-size: 11px; color: #6b7280; flex-wrap: wrap; }
.encrypt-hint { font-size: 12px; color: #059669; background: #ecfdf5; padding: 8px 12px; border-radius: 6px; margin-bottom: 14px; }
.modal-btns { display: flex; gap: 10px; justify-content: flex-end; margin-top: 8px; }

/* Batch */
.batch-list { max-height: 180px; overflow-y: auto; margin-bottom: 14px; }
.batch-item { padding: 6px 10px; font-size: 13px; color: #374151; border-bottom: 1px solid #f3f4f6; display: flex; align-items: center; gap: 8px; }

/* QR */
.qr-modal { text-align: center; }
.qr-info { text-align: left; margin-bottom: 14px; font-size: 13px; }
.qr-info p { margin: 0 0 4px; }
.qr-canvas-wrap { display: flex; justify-content: center; margin: 14px 0; }
.qr-canvas-wrap canvas { border: 1px solid #e5e7eb; border-radius: 8px; }
.qr-hint { font-size: 12px; color: #6b7280; margin: 0 0 14px; }

/* Transitions */
.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity 0.2s; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }
</style>
