<script setup>
import { ref, computed } from 'vue'

const users = ref([
  { id: 1, username: 'zhang_admin', org: 'XX建设集团', prefix: '88.550', status: 'online', lastLogin: '2024-01-16 09:30:00', role: '管理员' },
  { id: 2, username: 'li_operator', org: 'XX建设集团', prefix: '88.550', status: 'online', lastLogin: '2024-01-16 08:15:00', role: '操作员' },
  { id: 3, username: 'wang_viewer', org: 'YY监理公司', prefix: '88.551', status: 'offline', lastLogin: '2024-01-15 17:00:00', role: '查看者' },
  { id: 4, username: 'zhao_super', org: 'ZZ工程局', prefix: '88.552', status: 'online', lastLogin: '2024-01-16 10:00:00', role: '超级管理员' },
])

const currentPage = ref(1)
const pageSize = 5
const totalPages = computed(() => Math.ceil(users.value.length / pageSize))
const pagedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return users.value.slice(start, start + pageSize)
})

const modalVisible = ref(false)
const form = ref({ username: '', org: 'XX建设集团', prefix: '88.550', role: '操作员' })

function openAdd() {
  form.value = { username: '', org: 'XX建设集团', prefix: '88.550', role: '操作员' }
  modalVisible.value = true
}

function saveUser() {
  if (!form.value.username.trim()) return alert('请输入用户名')
  users.value.unshift({ id: Date.now(), status: 'offline', lastLogin: '—', ...form.value })
  modalVisible.value = false
}

function resetPassword(row) {
  alert(`已重置用户「${row.username}」的密码，新密码已发送至绑定手机`)
}
</script>

<template>
  <div class="module-page">
    <div class="page-toolbar">
      <h2>👤 用户与认证管理</h2>
      <button class="btn-primary" @click="openAdd">+ 新增用户</button>
    </div>

    <div class="info-bar">
      <span>🔑 当前 Token：eyJhbGciOi...{{ 'x'.repeat(24) }} <span class="tag green">有效</span></span>
      <span>🔄 鉴权方式：Header Authorization Bearer Token</span>
      <span>💾 缓存：Redis Session</span>
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>#</th><th>用户名</th><th>所属机构</th><th>企业前缀</th><th>角色</th><th>状态</th><th>最后登录</th><th>操作</th></tr>
        </thead>
        <tbody>
          <tr v-for="u in pagedData" :key="u.id">
            <td>{{ u.id }}</td>
            <td><strong>{{ u.username }}</strong></td>
            <td>{{ u.org }}</td>
            <td><code>{{ u.prefix }}</code></td>
            <td>{{ u.role }}</td>
            <td><span :class="['tag', u.status === 'online' ? 'green' : 'gray']">{{ u.status === 'online' ? '在线' : '离线' }}</span></td>
            <td>{{ u.lastLogin }}</td>
            <td>
              <button class="btn-sm" @click="resetPassword(u)">重置密码</button>
              <button class="btn-sm danger">禁用</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="pager">
      共 {{ users.length }} 条
      <button :disabled="currentPage <= 1" @click="currentPage--">◀</button>
      <span>{{ currentPage }} / {{ totalPages }}</span>
      <button :disabled="currentPage >= totalPages" @click="currentPage++">▶</button>
    </div>

    <!-- 新增弹窗 -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="modalVisible" class="modal-overlay" @click.self="modalVisible = false">
          <div class="modal-box">
            <h3>新增用户</h3>
            <div class="form-g"><label>用户名</label><input v-model="form.username" placeholder="请输入用户名" /></div>
            <div class="form-g"><label>所属机构</label><input v-model="form.org" /></div>
            <div class="form-g"><label>企业前缀</label><input v-model="form.prefix" /></div>
            <div class="form-g"><label>角色</label><select v-model="form.role"><option>管理员</option><option>操作员</option><option>查看者</option></select></div>
            <div class="modal-btns">
              <button class="btn-default" @click="modalVisible = false">取消</button>
              <button class="btn-primary" @click="saveUser">保存</button>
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
.info-bar { display: flex; gap: 24px; padding: 10px 24px; background: #f0f9ff; border-bottom: 1px solid #bae6fd; font-size: 12px; color: #0369a1; flex-shrink: 0; flex-wrap: wrap; }
.table-wrap { flex: 1; overflow: auto; padding: 16px 24px; }
table { width: 100%; border-collapse: collapse; font-size: 13px; }
th, td { padding: 10px 12px; text-align: left; border-bottom: 1px solid #f3f4f6; }
th { background: #f9fafb; color: #6b7280; font-weight: 600; position: sticky; top: 0; }
td { color: #374151; }
tr:hover td { background: #fafbfc; }
code { background: #f3f4f6; padding: 2px 6px; border-radius: 3px; font-size: 12px; }
.tag { padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 600; }
.tag.green { background: #d1fae5; color: #065f46; }
.tag.gray { background: #f3f4f6; color: #6b7280; }
.pager { display: flex; align-items: center; gap: 10px; padding: 12px 24px; border-top: 1px solid #e5e7eb; font-size: 13px; color: #6b7280; flex-shrink: 0; }
.pager button { padding: 4px 10px; border: 1px solid #d1d5db; border-radius: 4px; background: #fff; cursor: pointer; }
.pager button:disabled { opacity: 0.4; cursor: not-allowed; }
.btn-primary { background: #1e40af; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; }
.btn-default { background: #fff; color: #374151; border: 1px solid #d1d5db; padding: 8px 16px; border-radius: 6px; font-size: 13px; cursor: pointer; }
.btn-sm { padding: 4px 10px; border: 1px solid #d1d5db; border-radius: 4px; background: #fff; font-size: 12px; cursor: pointer; margin-right: 4px; }
.btn-sm.danger { color: #ef4444; border-color: #fca5a5; }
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
