<script setup>
import { ref, computed } from 'vue'

// ===== 模拟数据 =====
const templates = ref([
  { id: 1, name: '施工安全标识模板', enKey: 'safety_sign', fieldCount: 8, isPublic: true, createTime: '2024-01-10' },
  { id: 2, name: '设备巡检标识模板', enKey: 'device_check', fieldCount: 6, isPublic: true, createTime: '2024-01-12' },
  { id: 3, name: '材料验收标识模板', enKey: 'material_accept', fieldCount: 10, isPublic: false, createTime: '2024-01-14' },
  { id: 4, name: '区域管控标识模板', enKey: 'area_control', fieldCount: 5, isPublic: true, createTime: '2024-01-15' },
  { id: 5, name: '人员资质标识模板', enKey: 'personnel_cert', fieldCount: 7, isPublic: false, createTime: '2024-01-16' },
])

// ===== 分页 =====
const currentPage = ref(1)
const pageSize = 5
const totalPages = computed(() => Math.ceil(templates.value.length / pageSize))
const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return templates.value.slice(start, start + pageSize)
})

// ===== 弹窗 =====
const modalVisible = ref(false)
const modalTitle = ref('新增模板')
const form = ref({ name: '', enKey: '', isPublic: true })

function openAdd() {
  modalTitle.value = '新增模板'
  form.value = { name: '', enKey: '', isPublic: true }
  modalVisible.value = true
}

function openEdit(row) {
  modalTitle.value = '编辑模板'
  form.value = { ...row }
  modalVisible.value = true
}

function saveTemplate() {
  if (!form.value.name.trim()) return alert('请输入模板名称')
  if (form.value.id) {
    const idx = templates.value.findIndex(t => t.id === form.value.id)
    if (idx > -1) templates.value[idx] = { ...form.value }
  } else {
    templates.value.unshift({ id: Date.now(), fieldCount: 0, createTime: new Date().toISOString().slice(0, 10), ...form.value })
  }
  modalVisible.value = false
}

function deleteTemplate(row) {
  if (confirm(`确认删除模板「${row.name}」？`)) {
    templates.value = templates.value.filter(t => t.id !== row.id)
  }
}
</script>

<template>
  <div class="module-page">
    <div class="page-toolbar">
      <h2>📋 模板管理</h2>
      <button class="btn-primary" @click="openAdd">+ 新增模板</button>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th><th>模板名称</th><th>英文标识</th><th>字段数</th><th>是否公开</th><th>创建时间</th><th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in pagedData" :key="t.id">
            <td>{{ t.id }}</td>
            <td><strong>{{ t.name }}</strong></td>
            <td><code>{{ t.enKey }}</code></td>
            <td>{{ t.fieldCount }}</td>
            <td><span :class="['tag', t.isPublic ? 'green' : 'orange']">{{ t.isPublic ? '公开' : '私有' }}</span></td>
            <td>{{ t.createTime }}</td>
            <td>
              <button class="btn-sm" @click="openEdit(t)">编辑</button>
              <button class="btn-sm danger" @click="deleteTemplate(t)">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="pager">
      共 {{ templates.length }} 条
      <button :disabled="currentPage <= 1" @click="currentPage--">◀</button>
      <span>{{ currentPage }} / {{ totalPages }}</span>
      <button :disabled="currentPage >= totalPages" @click="currentPage++">▶</button>
    </div>

    <!-- 新增/编辑弹窗 -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="modalVisible" class="modal-overlay" @click.self="modalVisible = false">
          <div class="modal-box">
            <h3>{{ modalTitle }}</h3>
            <div class="form-g">
              <label>模板名称</label>
              <input v-model="form.name" placeholder="如：施工安全标识模板" />
            </div>
            <div class="form-g">
              <label>英文标识</label>
              <input v-model="form.enKey" placeholder="如：safety_sign" />
            </div>
            <div class="form-g">
              <label>是否公开</label>
              <select v-model="form.isPublic">
                <option :value="true">公开</option>
                <option :value="false">私有</option>
              </select>
            </div>
            <div class="modal-btns">
              <button class="btn-default" @click="modalVisible = false">取消</button>
              <button class="btn-primary" @click="saveTemplate">保存</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.module-page { height: 100%; display: flex; flex-direction: column; }
.page-toolbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; border-bottom: 1px solid #e5e7eb; background: #fff; flex-shrink: 0; }
.page-toolbar h2 { margin: 0; font-size: 18px; }
.table-wrap { flex: 1; overflow: auto; padding: 16px 24px; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #f3f4f6; }
th { background: #f9fafb; color: #6b7280; font-weight: 600; position: sticky; top: 0; }
td { color: #374151; }
tr:hover td { background: #fafbfc; }
code { background: #f3f4f6; padding: 2px 6px; border-radius: 3px; font-size: 12px; }
.tag { padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 600; }
.tag.green { background: #d1fae5; color: #065f46; }
.tag.orange { background: #ffedd5; color: #9a3412; }
.pager { display: flex; align-items: center; gap: 10px; padding: 12px 24px; border-top: 1px solid #e5e7eb; font-size: 13px; color: #6b7280; flex-shrink: 0; }
.pager button { padding: 4px 10px; border: 1px solid #d1d5db; border-radius: 4px; background: #fff; cursor: pointer; }
.pager button:disabled { opacity: 0.4; cursor: not-allowed; }
.btn-primary { background: #1e40af; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
.btn-default { background: #fff; color: #374151; border: 1px solid #d1d5db; padding: 8px 16px; border-radius: 6px; font-size: 13px; cursor: pointer; }
.btn-sm { padding: 4px 10px; border: 1px solid #d1d5db; border-radius: 4px; background: #fff; font-size: 12px; cursor: pointer; margin-right: 4px; }
.btn-sm.danger { color: #ef4444; border-color: #fca5a5; }
.btn-sm.danger:hover { background: #fef2f2; }

/* Modal */
.modal-overlay { position: fixed; inset: 0; z-index: 20000; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; }
.modal-box { background: #fff; border-radius: 12px; padding: 24px; width: 420px; max-width: 92vw; box-shadow: 0 20px 60px rgba(0,0,0,0.2); }
.modal-box h3 { margin: 0 0 18px; font-size: 16px; }
.form-g { margin-bottom: 14px; }
.form-g label { display: block; font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 4px; }
.form-g input, .form-g select { width: 100%; padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 13px; outline: none; box-sizing: border-box; }
.form-g input:focus, .form-g select:focus { border-color: #3b82f6; }
.modal-btns { display: flex; gap: 10px; justify-content: flex-end; margin-top: 18px; }
.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity 0.2s; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }
</style>
