<script setup>
import { ref, computed } from 'vue'
import ModuleAccess from '../components/datawork/ModuleAccess.vue'
import ModuleCleaning from '../components/datawork/ModuleCleaning.vue'
import ModuleSelection from '../components/datawork/ModuleSelection.vue'
import ModuleAnnotation from '../components/datawork/ModuleAnnotation.vue'
import ModuleDataset from '../components/datawork/ModuleDataset.vue'
import ModuleModel from '../components/datawork/ModuleModel.vue'

const activeNav = ref('access')
const modules = {
  access: ModuleAccess,
  cleaning: ModuleCleaning,
  selection: ModuleSelection,
  annotation: ModuleAnnotation,
  dataset: ModuleDataset,
  model: ModuleModel,
}
const currentModule = computed(() => modules[activeNav.value])

const navItems = [
  { key:'access', label:'数据接入中心', sub:'原始数据接入', icon:'📥' },
  { key:'cleaning', label:'数据清洗中心', sub:'数据清洗处理', icon:'🧹' },
  { key:'selection', label:'样本筛选中心', sub:'训练样本筛选', icon:'🎯' },
  { key:'annotation', label:'数据标注中心', sub:'AI数据标注', icon:'🏷️' },
  { key:'dataset', label:'数据集生成中心', sub:'训练数据集生成', icon:'📦' },
  { key:'model', label:'模型状态中心', sub:'模型训练状态预览', icon:'🧠' },
]

const metrics = [
  { label:'在线节点', value:'12', cls:'blue' },
  { label:'今日处理数据', value:'15.6TB', cls:'green' },
  { label:'数据质量评分', value:'96.8%', cls:'yellow' },
  { label:'系统状态', value:'运行正常', cls:'green', dot:true },
]
</script>

<template>
  <div class="dashboard">
    <!-- ===== 顶部全局栏 ===== -->
    <header class="topbar">
      <div class="tb-left">
        <div class="tb-icon">🏛️</div>
        <div>
          <h1 class="tb-title">数据中台（数据治理中心）</h1>
          <span class="tb-sub">Data Governance Center</span>
        </div>
      </div>
      <div class="tb-right">
        <div v-for="m in metrics" :key="m.label" class="tb-metric">
          <span v-if="m.dot" class="sdot on"></span>
          <span class="tbm-label">{{ m.label }}</span>
          <span :class="['tbm-val', m.cls]">{{ m.value }}</span>
        </div>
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
            <div class="sb-text">
              <span class="sb-name">{{ n.label }}</span>
              <span class="sb-desc">{{ n.sub }}</span>
            </div>
            <span v-if="activeNav===n.key" class="sb-indicator"></span>
          </div>
        </nav>
      </aside>

      <!-- ===== 右侧内容区 ===== -->
      <main class="content">
        <Transition name="fade-up" mode="out-in">
          <component :is="currentModule" :key="activeNav" />
        </Transition>
      </main>
    </div>
  </div>
</template>

<style>
html, body { margin:0; padding:0; overflow:hidden; }
::-webkit-scrollbar { width:4px; }
::-webkit-scrollbar-track { background:rgba(30,144,255,.1); }
::-webkit-scrollbar-thumb { background:rgba(30,144,255,.4); border-radius:2px; }
</style>

<style scoped>
.dashboard {
  width:100vw; height:100vh;
  background: linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0a1628 100%);
  color:#e5e7eb; font-family: 'Noto Sans SC', Inter, sans-serif; font-size:14px;
  display:flex; flex-direction:column; overflow:hidden;
}

/* ===== 顶栏 ===== */
.topbar {
  height:60px; flex-shrink:0;
  background: linear-gradient(to right, rgba(30,58,138,.2), transparent, rgba(30,58,138,.2));
  border-bottom:1px solid rgba(30,144,255,.2);
  display:flex; align-items:center; justify-content:space-between; padding:0 24px;
}
.tb-left { display:flex; align-items:center; gap:12px; }
.tb-icon { width:38px;height:38px;border-radius:8px;background:rgba(30,144,255,.2);border:1px solid rgba(30,144,255,.4);display:flex;align-items:center;justify-content:center;font-size:20px; }
.tb-title { margin:0; font-size:17px; font-weight:700; color:#fff; text-shadow:0 0 10px rgba(30,144,255,.4); }
.tb-sub { font-size:10px; color:rgba(147,197,253,.7); }
.tb-right { display:flex; align-items:center; gap:28px; }
.tb-metric { display:flex; align-items:center; gap:6px; font-size:12px; }
.tbm-label { color:rgba(147,197,253,.7); }
.tbm-val { font-weight:700; }
.tbm-val.blue { color:#60a5fa; } .tbm-val.green { color:#4ade80; } .tbm-val.yellow { color:#facc15; }
.sdot { width:7px;height:7px;border-radius:50%;flex-shrink:0; } .sdot.on { background:#4ade80; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }

/* ===== 主体 ===== */
.main-row { flex:1; display:flex; min-height:0; }

/* ===== 侧栏 ===== */
.sidebar { width:240px; flex-shrink:0; border-right:1px solid rgba(30,144,255,.2); padding:12px 0; overflow-y:auto; }
.sb-nav { display:flex; flex-direction:column; gap:2px; }
.sb-item { display:flex; align-items:center; gap:10px; padding:12px 18px; cursor:pointer; transition:.2s; position:relative; border-left:3px solid transparent; }
.sb-item:hover { background:rgba(30,144,255,.08); }
.sb-item.active { background:linear-gradient(90deg,rgba(30,144,255,.18),transparent); border-left-color:#1e90ff; }
.sb-icon { font-size:17px; width:22px; text-align:center; flex-shrink:0; }
.sb-text { display:flex; flex-direction:column; gap:1px; flex:1; }
.sb-name { font-size:13px; color:#d1d5db; font-weight:500; }
.sb-item.active .sb-name { color:#60a5fa; }
.sb-desc { font-size:10px; color:#6b7280; }
.sb-indicator { position:absolute; right:12px; width:6px;height:6px;border-radius:50%;background:#1e90ff;box-shadow:0 0 8px rgba(30,144,255,.6); }

/* ===== 内容区 ===== */
.content { flex:1; padding:24px; overflow-y:auto; }

/* 过渡动画 */
.fade-up-enter-active { transition: all .35s ease; }
.fade-up-leave-active { transition: all .2s ease; }
.fade-up-enter-from { opacity:0; transform:translateY(10px); }
.fade-up-leave-to { opacity:0; }

@media(max-width:1100px){ .sidebar { width:180px; } .tb-right { gap:14px; } }
</style>
