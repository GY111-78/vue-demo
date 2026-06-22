<script setup>
import { ref, computed } from 'vue'
import ModuleOverview from '../components/robotwok/ModuleOverview.vue'
import ModuleDataSync from '../components/robotwok/ModuleDataSync.vue'
import ModuleConnector from '../components/robotwok/ModuleConnector.vue'
import ModuleAI from '../components/robotwok/ModuleAI.vue'
import ModuleLog from '../components/robotwok/ModuleLog.vue'
import ModuleAlert from '../components/robotwok/ModuleAlert.vue'
import ModuleConfig from '../components/robotwok/ModuleConfig.vue'
//访问 http://localhost:5173/robotwok
const activeNav = ref('overview')
const modules = {
  overview: ModuleOverview,
  datasync: ModuleDataSync,
  connector: ModuleConnector,
  ai: ModuleAI,
  log: ModuleLog,
  alert: ModuleAlert,
  config: ModuleConfig,
}
const currentModule = computed(() => modules[activeNav.value])

const navItems = [
  { key:'overview', label:'节点总览看板', icon:'📊' },
  { key:'datasync', label:'数据中台对接管理', icon:'📡' },
  { key:'connector', label:'通信连接器管理', icon:'🔌' },
  { key:'ai', label:'AI图像智能识别中心', icon:'🤖' },
  { key:'log', label:'数据交互日志查询', icon:'📜' },
  { key:'alert', label:'系统告警中心', icon:'🚨' },
  { key:'config', label:'系统参数配置', icon:'⚙️' },
]

const globalActions = ['🔄 一键同步中台','🔌 批量重连','🤖 重启AI引擎','📥 导出日志','⚙️ 系统设置']
</script>

<template>
  <div class="dashboard">
    <!-- ===== 顶部导航栏 ===== -->
    <header class="topbar">
      <div class="tb-left">
        <div class="tb-icon">🤖</div>
        <div>
          <h1 class="tb-title">机器人企业协同数据节点管理平台</h1>
          <div class="tb-meta">
            <span class="mono">ROBOT-NODE-001</span>
            <span class="sdot on"></span> 在线
            <span>| 中台已连接</span>
            <span>| 建设公司：8 家</span>
            <span class="green">| AI服务：正常</span>
          </div>
        </div>
      </div>
      <div class="tb-right">
        <button v-for="a in globalActions" :key="a" class="gbtn">{{ a }}</button>
      </div>
    </header>

    <div class="main-row">
      <!-- ===== 左侧菜单栏 ===== -->
      <aside class="sidebar">
        <nav class="sb-nav">
          <div
            v-for="n in navItems" :key="n.key"
            class="sb-item" :class="{ active:activeNav===n.key }"
            @click="activeNav=n.key"
          >
            <span class="sb-icon">{{ n.icon }}</span>
            <span class="sb-name">{{ n.label }}</span>
            <span v-if="activeNav===n.key" class="sb-indicator"></span>
          </div>
        </nav>
      </aside>

      <!-- ===== 内容区 ===== -->
      <main class="content">
        <Transition name="fade-up" mode="out-in">
          <component :is="currentModule" :key="activeNav" />
        </Transition>
      </main>
    </div>
  </div>
</template>

<style>
html,body{margin:0;padding:0;overflow:hidden}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:rgba(30,144,255,.1)}::-webkit-scrollbar-thumb{background:rgba(30,144,255,.4);border-radius:2px}
</style>

<style scoped>
.dashboard{width:100vw;height:100vh;background:linear-gradient(135deg,#0a1628 0%,#0d2137 50%,#0a1628 100%);color:#e5e7eb;font-family:'Noto Sans SC',Inter,sans-serif;font-size:14px;display:flex;flex-direction:column;overflow:hidden}

/* 顶栏 */
.topbar{min-height:64px;flex-shrink:0;background:linear-gradient(to right,rgba(30,58,138,.2),transparent,rgba(30,58,138,.2));border-bottom:1px solid rgba(30,144,255,.2);display:flex;align-items:center;justify-content:space-between;padding:8px 20px;gap:16px;flex-wrap:wrap}
.tb-left{display:flex;align-items:center;gap:12px}
.tb-icon{width:40px;height:40px;border-radius:8px;background:rgba(30,144,255,.2);border:1px solid rgba(30,144,255,.4);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0}
.tb-title{margin:0;font-size:16px;font-weight:700;color:#fff;text-shadow:0 0 10px rgba(30,144,255,.4)}
.tb-meta{font-size:10px;color:rgba(147,197,253,.7);display:flex;gap:8px;margin-top:2px;flex-wrap:wrap}
.mono{font-family:monospace;color:#93c5fd}
.sdot{width:7px;height:7px;border-radius:50%;display:inline-block}.sdot.on{background:#4ade80;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
.green{color:#4ade80}
.tb-right{display:flex;gap:6px;flex-wrap:wrap}
.gbtn{padding:5px 10px;border:1px solid rgba(30,144,255,.25);border-radius:5px;background:rgba(30,144,255,.1);color:#93c5fd;font-size:11px;cursor:pointer;transition:.2s;white-space:nowrap}
.gbtn:hover{background:rgba(30,144,255,.25);color:#60a5fa}

/* 主行 */
.main-row{flex:1;display:flex;min-height:0}

/* 侧栏 */
.sidebar{width:220px;flex-shrink:0;border-right:1px solid rgba(30,144,255,.2);padding:10px 0;overflow-y:auto}
.sb-nav{display:flex;flex-direction:column;gap:2px}
.sb-item{display:flex;align-items:center;gap:10px;padding:11px 18px;cursor:pointer;transition:.2s;position:relative;border-left:3px solid transparent}
.sb-item:hover{background:rgba(30,144,255,.08)}
.sb-item.active{background:linear-gradient(90deg,rgba(30,144,255,.18),transparent);border-left-color:#1e90ff}
.sb-icon{font-size:17px;width:22px;text-align:center;flex-shrink:0}
.sb-name{font-size:13px;color:#d1d5db;font-weight:500}
.sb-item.active .sb-name{color:#60a5fa}
.sb-indicator{position:absolute;right:12px;width:6px;height:6px;border-radius:50%;background:#1e90ff;box-shadow:0 0 8px rgba(30,144,255,.6)}

/* 内容 */
.content{flex:1;padding:22px;overflow-y:auto}

/* 动画 */
.fade-up-enter-active{transition:all .35s ease}.fade-up-leave-active{transition:all .2s ease}
.fade-up-enter-from{opacity:0;transform:translateY(10px)}.fade-up-leave-to{opacity:0}

@media(max-width:1100px){.sidebar{width:170px}.tb-right{display:none}}
</style>
