<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import QiYeIdentity from '../components/qiyev2/QiYeIdentity.vue'
import QiYeTemplate from '../components/qiyev2/QiYeTemplate.vue'
import QiYeAuth from '../components/qiyev2/QiYeAuth.vue'
import QiYeShell from '../components/qiyev2/QiYeShell.vue'

const router = useRouter()

// ===== 登录用户 =====
const user = reactive({
  name: '张管理',
  org: 'XX建设集团有限公司',
  prefix: '88.550',
  token: 'eyJhbGciOiJIUzI1NiIs...' + '●'.repeat(28),
  loggedIn: true,
})

// ===== 菜单 =====
const menus = [
  { key: 'auth', label: '用户与认证管理', icon: '👤' },
  { key: 'template', label: '模板管理', icon: '📋' },
  { key: 'auth-field', label: '模板字段授权', icon: '🔐' },
  { key: 'identity', label: '标识信息管理', icon: '🏷️' },
  { key: 'proxy', label: '二级节点代理配置', icon: '🔗' },
  { key: 'params', label: '系统参数管理', icon: '⚙️' },
  { key: 'logs', label: '操作日志管理', icon: '📜' },
  { key: 'cache', label: '缓存配置管理', icon: '💾' },
]

const activeMenu = ref('identity')
const sidebarCollapsed = ref(false)

// ===== 动态组件 =====
const moduleMap = {
  identity: QiYeIdentity,
  template: QiYeTemplate,
  auth: QiYeAuth,
}

const currentModule = computed(() => {
  return moduleMap[activeMenu.value] || QiYeShell
})

const currentMenuLabel = computed(() => {
  return menus.find(m => m.key === activeMenu.value)?.label || '功能模块'
})

// ===== 底部状态 =====
const systemStatus = reactive({
  service: true,
  nodeConnected: true,
  cacheRunning: true,
  lastLog: '标识注册成功 — 通道A 1号塔吊 — 2024-01-15 14:30:22',
  lastLogTime: '2024-01-15 14:30:22',
})

const currentTime = ref(new Date().toLocaleTimeString())
let timer = null
onMounted(() => { timer = setInterval(() => { currentTime.value = new Date().toLocaleTimeString() }, 1000) })
onBeforeUnmount(() => { if (timer) clearInterval(timer) })

// ===== 退出登录 =====
function logout() {
  if (confirm('确认退出登录？')) {
    router.push('/')
  }
}
</script>

<template>
  <div class="qiyev2-layout">
    <!-- ========== 顶部导航栏 ========== -->
    <header class="top-bar">
      <div class="top-left">
        <button class="collapse-btn" @click="sidebarCollapsed = !sidebarCollapsed" title="折叠菜单">
          ☰
        </button>
        <h1>🛡️ 元码通 · 企业后台管理</h1>
      </div>
      <div class="top-center">
        <span class="top-org">🏢 {{ user.org }}</span>
        <span class="top-prefix">前缀：<code>{{ user.prefix }}</code></span>
      </div>
      <div class="top-right">
        <span class="top-user">👤 {{ user.name }}</span>
        <span class="login-dot online"></span>
        <span class="login-text">已登录</span>
        <span class="top-time">{{ currentTime }}</span>
        <button class="logout-btn" @click="logout">退出登录</button>
      </div>
    </header>

    <div class="main-row">
      <!-- ========== 左侧菜单栏 ========== -->
      <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
        <nav class="side-nav">
          <div
            v-for="m in menus"
            :key="m.key"
            class="nav-item"
            :class="{ active: activeMenu === m.key }"
            @click="activeMenu = m.key"
          >
            <span class="nav-icon">{{ m.icon }}</span>
            <span v-show="!sidebarCollapsed" class="nav-label">{{ m.label }}</span>
          </div>
        </nav>
      </aside>

      <!-- ========== 中间内容区 ========== -->
      <main class="content-area">
        <component :is="currentModule" :key="activeMenu" :title="currentMenuLabel" />
      </main>
    </div>

    <!-- ========== 底部状态栏 ========== -->
    <footer class="bottom-bar">
      <div class="bottom-left">
        <span :class="['status-item', systemStatus.service ? 'ok' : 'err']">
          ● 服务健康
        </span>
        <span :class="['status-item', systemStatus.nodeConnected ? 'ok' : 'err']">
          ● 二级节点 {{ systemStatus.nodeConnected ? '已连接' : '断开' }}
        </span>
        <span :class="['status-item', systemStatus.cacheRunning ? 'ok' : 'err']">
          ● 缓存 {{ systemStatus.cacheRunning ? '正常' : '异常' }}
        </span>
      </div>
      <div class="bottom-right">
        <span class="log-hint">📜 {{ systemStatus.lastLogTime }} — {{ systemStatus.lastLog }}</span>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* ===== 整体布局 ===== */
.qiyev2-layout {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #f0f2f5;
  color: #1f2937;
}

/* ===== 顶部导航栏 ===== */
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 50px;
  padding: 0 16px;
  background: #1e3a5f;
  color: #e2e8f0;
  flex-shrink: 0;
  z-index: 100;
  gap: 16px;
}

.top-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.collapse-btn {
  background: none;
  border: 1px solid rgba(255,255,255,0.3);
  color: #e2e8f0;
  font-size: 16px;
  padding: 4px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.collapse-btn:hover {
  background: rgba(255,255,255,0.1);
}

.top-left h1 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  white-space: nowrap;
}

.top-center {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 13px;
  color: #cbd5e1;
}

.top-prefix code {
  background: rgba(255,255,255,0.15);
  padding: 2px 8px;
  border-radius: 3px;
  color: #93c5fd;
  font-size: 12px;
}

.top-right {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  flex-shrink: 0;
}

.login-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
}

.login-dot.online {
  background: #10b981;
  box-shadow: 0 0 6px rgba(16,185,129,0.5);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.login-text { color: #86efac; font-weight: 600; }

.top-time {
  color: #94a3b8;
  font-variant-numeric: tabular-nums;
  min-width: 65px;
}

.logout-btn {
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.25);
  color: #fecaca;
  padding: 5px 14px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.2s;
}

.logout-btn:hover {
  background: #dc2626;
  color: #fff;
  border-color: #dc2626;
}

/* ===== 主体行 ===== */
.main-row {
  flex: 1;
  display: flex;
  min-height: 0;
}

/* ===== 左侧菜单栏 ===== */
.sidebar {
  width: 220px;
  background: #fff;
  border-right: 1px solid #e5e7eb;
  overflow-y: auto;
  flex-shrink: 0;
  transition: width 0.25s;
}

.sidebar.collapsed {
  width: 56px;
}

.side-nav {
  padding: 8px 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 16px;
  cursor: pointer;
  font-size: 13px;
  color: #4b5563;
  transition: all 0.15s;
  border-left: 3px solid transparent;
  white-space: nowrap;
}

.nav-item:hover {
  background: #f3f4f6;
  color: #111827;
}

.nav-item.active {
  background: #eff6ff;
  color: #1e40af;
  border-left-color: #1e40af;
  font-weight: 600;
}

.nav-icon {
  font-size: 18px;
  width: 24px;
  text-align: center;
  flex-shrink: 0;
}

.nav-label {
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ===== 内容区 ===== */
.content-area {
  flex: 1;
  min-width: 0;
  background: #fff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* ===== 底部状态栏 ===== */
.bottom-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 32px;
  padding: 0 16px;
  background: #1e293b;
  color: #94a3b8;
  font-size: 12px;
  flex-shrink: 0;
  gap: 16px;
}

.bottom-left {
  display: flex;
  gap: 18px;
}

.status-item {
  font-weight: 600;
}

.status-item.ok {
  color: #86efac;
}

.status-item.err {
  color: #fca5a5;
}

.bottom-right {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.log-hint {
  color: #64748b;
}

/* ===== 响应式 ===== */
@media (max-width: 900px) {
  .sidebar {
    width: 56px;
  }
  .sidebar:not(.collapsed) {
    position: absolute;
    left: 0;
    top: 50px;
    bottom: 32px;
    z-index: 99;
    width: 220px;
    box-shadow: 4px 0 20px rgba(0,0,0,0.15);
  }
  .top-center {
    display: none;
  }
  .bottom-right {
    display: none;
  }
}
</style>
