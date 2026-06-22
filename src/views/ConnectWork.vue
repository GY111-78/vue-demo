<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import ModuleIdentity from '../components/connectwork/ModuleIdentity.vue'
import ModuleDataAccess from '../components/connectwork/ModuleDataAccess.vue'
import ModuleProduct from '../components/connectwork/ModuleProduct.vue'
import ModuleContract from '../components/connectwork/ModuleContract.vue'
import ModuleDelivery from '../components/connectwork/ModuleDelivery.vue'
import ModuleAudit from '../components/connectwork/ModuleAudit.vue'

// ===== 导航 =====
const activeNav = ref('identity')
const modules = {
  identity: ModuleIdentity,
  dataAccess: ModuleDataAccess,
  product: ModuleProduct,
  contract: ModuleContract,
  delivery: ModuleDelivery,
  audit: ModuleAudit,
}
const currentModule = computed(() => modules[activeNav.value])

const navItems = [
  { key:'identity', label:'身份可信管理', sub:'CA 认证·双向信任', icon:'🛡️' },
  { key:'dataAccess', label:'数据资源接入', sub:'多源异构·统一适配', icon:'🗄️' },
  { key:'product', label:'数据产品封装', sub:'目录管理·元码标识', icon:'📦' },
  { key:'contract', label:'数字合约履约', sub:'智能合约·刚性执行', icon:'📜' },
  { key:'delivery', label:'安全交付通道', sub:'点对点加密·国密算法', icon:'🔒' },
  { key:'audit', label:'审计计量运维', sub:'全链路追溯·计量计费', icon:'📊' },
]

// ===== 时钟 =====
const clock = ref('')
let timer = null
onMounted(() => {
  timer = setInterval(() => {
    const d = new Date()
    clock.value = d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0')
  }, 1000)
})
onBeforeUnmount(() => { if(timer) clearInterval(timer) })

// ===== 右侧面板数据 =====
const quickActions = [
  { icon:'📤', text:'上架数据产品' },
  { icon:'📝', text:'签署数字合约' },
  { icon:'📊', text:'查看审计报告' },
  { icon:'⚙️', text:'系统配置' },
]
const dataLevels = [
  { label:'核心数据', pct:5, cls:'red' },
  { label:'重要数据', pct:35, cls:'orange' },
  { label:'一般数据', pct:45, cls:'yellow' },
  { label:'公开数据', pct:15, cls:'green' },
]
</script>

<template>
  <div class="dashboard">
    <!-- ===== 顶部标题栏 ===== -->
    <header class="topbar">
      <div class="tb-left">
        <div class="shield-icon">🛡️</div>
        <div class="tb-title-group">
          <h1 class="tb-title">可信数据空间 · 接入连接器</h1>
          <span class="tb-sub">山西路桥集团 - 数据主权守门人</span>
        </div>
      </div>
      <div class="tb-right">
        <span class="tb-status"><span class="sdot"></span> 运行正常</span>
        <span class="tb-node">节点ID：<span class="mono">SXLQ-CONN-001</span></span>
        <span class="tb-clock">{{ clock }}</span>
      </div>
    </header>

    <div class="main-row">
      <!-- ===== 左侧导航栏 ===== -->
      <aside class="sidebar">
        <div class="sb-section">
          <div class="sb-label">功能模块</div>
          <nav class="sb-nav">
            <div
              v-for="n in navItems" :key="n.key"
              class="sb-item" :class="{ active:activeNav===n.key }"
              @click="activeNav=n.key"
            >
              <span class="sb-icon">{{ n.icon }}</span>
              <div class="sb-text">
                <span class="sb-name">{{ n.label }}</span>
                <span class="sb-desc">{{ n.sub }}</span>
              </div>
            </div>
          </nav>
        </div>

        <!-- 连接器负载 -->
        <div class="sb-load">
          <div class="sb-load-head">
            <span>连接器负载</span>
            <span class="green">健康</span>
          </div>
          <div v-for="(v,k) in {CPU:'23%',内存:'45%',网络:'12%'}" :key="k" class="load-item">
            <div class="load-row"><span>{{ k }}</span><span class="mono blue-t">{{ v }}</span></div>
            <div class="prog-track"><div class="prog-fill" :style="{width:v}"></div></div>
          </div>
        </div>
      </aside>

      <!-- ===== 中间内容区 ===== -->
      <main class="content">
        <Transition name="fade-up" mode="out-in">
          <component :is="currentModule" :key="activeNav" />
        </Transition>
      </main>

      <!-- ===== 右侧状态面板 ===== -->
      <aside class="right-panel">
        <!-- 连接器概览 -->
        <div class="rp-section">
          <div class="rp-label">连接器概览</div>
          <div class="tech-card corner" style="padding:14px">
            <div class="rp-conn-head">
              <div class="rp-conn-icon">🖥️</div>
              <div>
                <div class="rp-conn-name">接入连接器</div>
                <div class="rp-conn-id mono">SXLQ-CONN-001</div>
              </div>
            </div>
            <div class="rp-detail-list">
              <div v-for="(v,k) in {'部署位置':'集团总部机房','部署形态':'软硬一体网关','安全等级':'等保三级','国密算法':'SM2/SM3/SM4','运行时长':'127 天 8 小时'}" :key="k" class="rp-dl-row">
                <span class="rp-dl-label">{{ k }}</span>
                <span :class="['rp-dl-val',k==='安全等级'?'green':'']">{{ v }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 今日关键指标 -->
        <div class="rp-section">
          <div class="rp-label">今日关键指标</div>
          <div class="rp-metrics">
            <div v-for="m in [{l:'数据调用次数',v:'3,847',s:'↑ 12.5% 较昨日',g:true},{l:'数据传输量',v:'12.8GB',s:'↑ 8.3% 较昨日',g:true},{l:'活跃合约数',v:'48',s:'全部正常履约'},{l:'安全事件',v:'1',s:'异常连接已拦截',y:true}]" :key="m.l" class="rp-mcard">
              <div class="rp-mrow"><span class="rp-ml">{{ m.l }}</span><span class="rp-mv">{{ m.v }}</span></div>
              <span :class="['rp-ms', m.g?'green':m.y?'yellow':'']">{{ m.s }}</span>
            </div>
          </div>
        </div>

        <!-- 数据分级分布 -->
        <div class="rp-section">
          <div class="rp-label">数据分级分布</div>
          <div class="tech-card corner" style="padding:14px">
            <div v-for="dl in dataLevels" :key="dl.label" class="load-item">
              <div class="load-row"><span :class="dl.cls">{{ dl.label }}</span><span>{{ dl.pct }}%</span></div>
              <div class="prog-track"><div class="prog-fill" :class="dl.cls" :style="{width:dl.pct+'%'}"></div></div>
            </div>
          </div>
        </div>

        <!-- 快速操作 -->
        <div class="rp-section">
          <div class="rp-label">快速操作</div>
          <button v-for="a in quickActions" :key="a.text" class="rp-btn">
            <span>{{ a.icon }}</span><span>{{ a.text }}</span>
          </button>
        </div>
      </aside>
    </div>
  </div>
</template>

<style>
/* ===== 全局样式（非 scoped，子组件继承） ===== */
html, body { margin:0; padding:0; overflow:hidden; }
::-webkit-scrollbar { width:4px; }
::-webkit-scrollbar-track { background:rgba(30,144,255,.1); }
::-webkit-scrollbar-thumb { background:rgba(30,144,255,.4); border-radius:2px; }
</style>

<style scoped>
/* ===== 整体 ===== */
.dashboard {
  width:100vw; height:100vh;
  background: linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0a1628 100%);
  color:#e5e7eb; font-family: 'Noto Sans SC', Inter, sans-serif; font-size:14px;
  display:flex; flex-direction:column; overflow:hidden;
}

/* ===== 顶部栏 ===== */
.topbar {
  height:73px; flex-shrink:0;
  background: linear-gradient(to right, rgba(30,58,138,.2), transparent, rgba(30,58,138,.2));
  border-bottom:1px solid rgba(30,144,255,.2);
  display:flex; align-items:center; justify-content:space-between; padding:0 24px;
}
.tb-left { display:flex; align-items:center; gap:14px; }
.shield-icon {
  width:40px;height:40px;border-radius:8px;
  background:rgba(30,144,255,.2); border:1px solid rgba(30,144,255,.4);
  display:flex;align-items:center;justify-content:center;font-size:22px;
}
.tb-title { margin:0; font-size:18px; font-weight:700; color:#fff; text-shadow:0 0 10px rgba(30,144,255,.5); }
.tb-sub { font-size:11px; color:rgba(147,197,253,.7); }
.tb-right { display:flex; align-items:center; gap:24px; font-size:13px; }
.tb-status { display:flex; align-items:center; gap:6px; color:#4ade80; }
.sdot { width:8px;height:8px;border-radius:50%;background:#4ade80; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
.tb-node { color:rgba(147,197,253,.7); }
.tb-clock { color:rgba(147,197,253,.7); font-variant-numeric:tabular-nums; min-width:150px; }
.mono { font-family: 'JetBrains Mono', 'Courier New', monospace; }
.green { color:#4ade80; }
.blue-t { color:#93c5fd; }

/* ===== 主体行 ===== */
.main-row { flex:1; display:flex; min-height:0; }

/* ===== 左侧导航 ===== */
.sidebar {
  width:256px; flex-shrink:0; border-right:1px solid rgba(30,144,255,.2);
  display:flex; flex-direction:column; padding:16px; gap:0; overflow-y:auto;
}
.sb-label { font-size:11px; color:rgba(96,165,250,.7); letter-spacing:.05em; margin-bottom:12px; text-transform:uppercase; }
.sb-nav { display:flex; flex-direction:column; gap:4px; }
.sb-item {
  display:flex; align-items:center; gap:12px; padding:12px 16px; border-left:3px solid transparent;
  cursor:pointer; transition:.2s; border-radius:0 4px 4px 0;
}
.sb-item:hover { background:rgba(30,144,255,.1); border-left-color:rgba(30,144,255,.5); }
.sb-item.active { background:linear-gradient(90deg,rgba(30,144,255,.2),transparent); border-left-color:#1e90ff; }
.sb-icon { font-size:18px; width:20px; text-align:center; flex-shrink:0; }
.sb-text { display:flex; flex-direction:column; gap:2px; }
.sb-name { font-size:13px; color:#e5e7eb; font-weight:500; }
.sb-item.active .sb-name { color:#1e90ff; }
.sb-desc { font-size:11px; color:#6b7280; }

/* 负载区 */
.sb-load { border-top:1px solid rgba(30,144,255,.2); padding-top:14px; margin-top:auto; }
.sb-load-head { display:flex; justify-content:space-between; font-size:11px; color:rgba(147,197,253,.7); margin-bottom:12px; }
.load-item { margin-bottom:10px; }
.load-row { display:flex; justify-content:space-between; font-size:11px; color:#9ca3af; margin-bottom:4px; }
.prog-track { height:6px; background:rgba(30,58,138,.5); border-radius:99px; overflow:hidden; }
.prog-fill { height:100%; background:linear-gradient(90deg,#1e90ff,#00d4ff); border-radius:99px; box-shadow:0 0 10px rgba(30,144,255,.5); }
.prog-fill.red { background:linear-gradient(90deg,#f87171,#ef4444); box-shadow:0 0 8px rgba(248,113,113,.4); }
.prog-fill.orange { background:linear-gradient(90deg,#fb923c,#f97316); box-shadow:0 0 8px rgba(251,146,60,.4); }
.prog-fill.yellow { background:linear-gradient(90deg,#facc15,#eab308); box-shadow:0 0 8px rgba(250,204,21,.4); }
.prog-fill.green { background:linear-gradient(90deg,#4ade80,#22c55e); box-shadow:0 0 8px rgba(74,222,128,.4); }

/* ===== 中间内容区 ===== */
.content { flex:1; padding:24px; overflow-y:auto; }

/* ===== 右侧面板 ===== */
.right-panel {
  width:288px; flex-shrink:0; border-left:1px solid rgba(30,144,255,.2);
  padding:16px; overflow-y:auto; display:flex; flex-direction:column; gap:20px;
}
.rp-label { font-size:11px; color:rgba(96,165,250,.7); letter-spacing:.05em; margin-bottom:12px; text-transform:uppercase; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.rp-conn-head { display:flex; align-items:center; gap:10px; margin-bottom:14px; }
.rp-conn-icon { width:44px;height:44px;border-radius:12px; background:linear-gradient(135deg,rgba(96,165,250,.3),rgba(30,144,255,.1)); border:1px solid rgba(30,144,255,.5); display:flex;align-items:center;justify-content:center; font-size:22px; }
.rp-conn-name { font-size:13px;color:#fff;font-weight:700; }
.rp-conn-id { font-size:11px;color:#9ca3af; }
.rp-detail-list { display:flex; flex-direction:column; }
.rp-dl-row { display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid rgba(30,144,255,.1); font-size:11px; }
.rp-dl-label { color:#9ca3af; } .rp-dl-val { color:#e5e7eb; }
.rp-metrics { display:flex; flex-direction:column; gap:10px; }
.rp-mcard { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:8px; padding:12px; transition:.3s; }
.rp-mcard:hover { border-color:rgba(30,144,255,.5); }
.rp-mrow { display:flex; justify-content:space-between; margin-bottom:4px; }
.rp-ml { font-size:11px;color:#9ca3af; } .rp-mv { font-size:17px;font-weight:700;color:#60a5fa; }
.rp-ms { font-size:10px;color:#6b7280; } .rp-ms.green { color:#4ade80; } .rp-ms.yellow { color:#facc15; }
.rp-btn {
  width:100%; height:40px; display:flex; align-items:center; gap:10px; padding:0 16px;
  background:rgba(30,144,255,.2); border:1px solid rgba(30,144,255,.3); border-radius:8px;
  color:#60a5fa; font-size:13px; cursor:pointer; margin-bottom:8px; transition:.3s;
}
.rp-btn:hover { background:rgba(30,144,255,.35); }

/* 模块切换动画 */
.fade-up-enter-active { transition: all .4s ease; }
.fade-up-leave-active { transition: all .2s ease; }
.fade-up-enter-from { opacity:0; transform:translateY(10px); }
.fade-up-leave-to { opacity:0; }

/* 颜色辅助 */
.red { color:#f87171; } .orange { color:#fb923c; } .yellow { color:#facc15; }

@media(max-width:1280px) {
  .sidebar { width:200px; } .right-panel { width:240px; }
}
</style>
