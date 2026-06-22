<script setup>
const cards = [
  { label:'活跃通道数', num:'8', sub:'● 全部正常', sc:'green', cls:'blue' },
  { label:'今日传输量', num:'12.8 GB', sub:'加密传输', cls:'blue' },
  { label:'加密算法', num:'SM4 + SM2', sub:'国密标准', cls:'green' },
  { label:'平均延迟', num:'23ms', sub:'省内节点', cls:'blue' },
]
const features = [
  { t:'数据不出本地', d:'原始数据永久留存本地，仅计算结果或密文对外传输' },
  { t:'端到端加密', d:'国密 SM4 对称加密 + SM2 密钥协商，全程密文传输' },
  { t:'平台不碰数据', d:'服务平台仅做管控，原始数据不经平台中转' },
]
const channels = [
  { name:'交科院 - 桥梁研究通道', peer:'省交通科学研究院', proto:'TLS 1.3 + SM4', flow:'2.3 GB', lat:'18ms', status:'连通' },
  { name:'交通厅 - 统计上报通道', peer:'省交通厅数据中心', proto:'TLS 1.3 + SM4', flow:'5.1 GB', lat:'25ms', status:'连通' },
  { name:'交行 - 授信数据通道', peer:'交通银行山西分行', proto:'TLS 1.3 + SM4', flow:'0.8 GB', lat:'32ms', status:'连通' },
  { name:'物流平台 - 货运通道', peer:'省智慧物流平台', proto:'TLS 1.3 + SM4', flow:'4.6 GB', lat:'21ms', status:'连通' },
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>安全数据交付通道</h2><p>点对点加密传输，数据不经过中心平台，国密算法端到端保护</p></div>

    <div class="grid4">
      <div v-for="c in cards" :key="c.label" class="data-card corner">
        <span class="dc-label">{{ c.label }}</span>
        <span :class="['dc-num', c.cls]">{{ c.num }}</span>
        <span :class="['dc-sub', c.sc]">{{ c.sub }}</span>
      </div>
    </div>

    <!-- 拓扑图 -->
    <div class="tech-card corner" style="margin-bottom:18px">
      <h3>🌐 数据传输通道拓扑（东西向点对点 + 南北向管控）</h3>
      <div class="topo">
        <!-- 左：本端 -->
        <div class="topo-node">
          <div class="tn-card blue">
            <div class="tn-icon">🖥️</div>
            <div class="tn-name">本端连接器</div>
            <div class="tn-sub">山西路桥</div>
          </div>
          <span class="tn-label">数据提供方节点</span>
        </div>

        <!-- 中间通道 -->
        <div class="topo-mid">
          <div class="ew-chan">
            <div class="flow-line"></div>
            <span class="ew-label">🔒 东西向 · 点对点加密通道 · SM4国密加密</span>
          </div>
          <div class="ns-chan">
            <div class="tn-card-sm purple">
              <div class="tn-icon-sm">🏛️</div>
              <span>可信数据空间服务平台</span>
            </div>
            <span class="ns-label">南北向 · 身份/目录/合约/审计同步</span>
          </div>
        </div>

        <!-- 右：对端 -->
        <div class="topo-node">
          <div class="tn-card green">
            <div class="tn-icon">🖥️</div>
            <div class="tn-name">对端连接器</div>
            <div class="tn-sub">省交科院</div>
          </div>
          <span class="tn-label">数据消费方节点</span>
        </div>
      </div>
    </div>

    <!-- 3 特性卡片 -->
    <div class="grid3">
      <div v-for="f in features" :key="f.t" class="feat-card">
        <div class="feat-t">✓ {{ f.t }}</div>
        <div class="feat-d">{{ f.d }}</div>
      </div>
    </div>

    <!-- 通道表格 -->
    <div class="tech-card corner" style="margin-top:18px">
      <h3 style="margin-bottom:14px">📋 活跃传输通道列表</h3>
      <table>
        <thead><tr><th>通道名称</th><th>对端节点</th><th>加密协议</th><th>今日流量</th><th>延迟</th><th>状态</th></tr></thead>
        <tbody>
          <tr v-for="ch in channels" :key="ch.name">
            <td class="white">{{ ch.name }}</td><td>{{ ch.peer }}</td>
            <td><span class="tag green">{{ ch.proto }}</span></td>
            <td>{{ ch.flow }}</td><td>{{ ch.lat }}</td>
            <td><span class="dot-pulse on"></span> ● {{ ch.status }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.grid4 { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:20px; }
.grid3 { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
.data-card { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:10px; padding:16px; position:relative; transition:.3s; display:flex; flex-direction:column; gap:4px; }
.data-card:hover { border-color:rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.15); }
.dc-label { font-size:11px; color:#9ca3af; }
.dc-num { font-size:22px; font-weight:700; }
.dc-num.blue { color:#60a5fa; text-shadow:0 0 10px rgba(96,165,250,.5); } .dc-num.green { color:#4ade80; text-shadow:0 0 8px rgba(74,222,128,.4); }
.dc-sub { font-size:11px; color:#6b7280; } .dc-sub.green { color:#4ade80; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0 0 14px; font-size:14px; color:#fff; }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }

/* 拓扑图 */
.topo { display:flex; align-items:center; gap:0; min-height:240px; }
.topo-node { display:flex; flex-direction:column; align-items:center; gap:8px; flex-shrink:0; }
.tn-card { width:120px;height:120px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center; gap:6px; }
.tn-card.blue { background:linear-gradient(135deg,rgba(96,165,250,.3),rgba(30,144,255,.1)); border:2px solid rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.2); }
.tn-card.green { background:linear-gradient(135deg,rgba(74,222,128,.3),rgba(34,197,94,.1)); border:2px solid rgba(74,222,128,.5); box-shadow:0 0 20px rgba(74,222,128,.2); }
.tn-icon { font-size:36px; } .tn-name { font-size:13px;color:#fff;font-weight:700; } .tn-sub { font-size:11px;color:#93c5fd; }
.tn-card.green .tn-sub { color:#86efac; }
.tn-label { font-size:11px;color:#9ca3af; }

.topo-mid { flex:1; display:flex; flex-direction:column; align-items:center; gap:28px; padding:0 24px; }
.ew-chan { width:100%; position:relative; display:flex; flex-direction:column; align-items:center; gap:8px; }
.flow-line { width:100%; height:6px; background:rgba(30,58,138,.5); border-radius:99px; overflow:hidden; position:relative; }
.flow-line::after { content:''; position:absolute; top:2px; left:-100%; width:200%; height:2px; background:linear-gradient(90deg,transparent,#1e90ff,transparent); animation:flow 2s linear infinite; }
@keyframes flow { 0%{transform:translateX(0)} 100%{transform:translateX(50%)} }
.ew-label { font-size:11px;color:#93c5fd; background:#0d2137; border:1px solid rgba(30,144,255,.3); border-radius:99px; padding:3px 12px; }

.ns-chan { display:flex; flex-direction:column; align-items:center; gap:6px; }
.tn-card-sm { width:150px;height:70px;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center; gap:2px; }
.tn-card-sm.purple { background:linear-gradient(135deg,rgba(192,132,252,.2),rgba(147,51,234,.05)); border:1px solid rgba(192,132,252,.3); }
.tn-icon-sm { font-size:20px; } .tn-card-sm span { font-size:11px;color:#e5e7eb; }
.ns-label { font-size:11px;color:#c084fc; margin-top:4px; }

/* 特性卡片 */
.feat-card { background:rgba(30,144,255,.05); border:1px solid rgba(30,144,255,.2); border-radius:8px; padding:12px; }
.feat-t { font-size:12px;color:#60a5fa;font-weight:600;margin-bottom:4px; }
.feat-d { font-size:11px;color:#9ca3af; }

/* 表格 */
table { width:100%; border-collapse:collapse; font-size:13px; }
th { text-align:left; color:#9ca3af; font-size:11px; padding-bottom:10px; border-bottom:1px solid rgba(30,144,255,.2); }
td { padding:10px 0; color:#d1d5db; border-bottom:1px solid rgba(30,144,255,.1); }
tr:last-child td { border-bottom:none; }
.white { color:#e5e7eb; font-weight:500; }
.tag.green { background:rgba(74,222,128,.1); color:#4ade80; padding:3px 8px; border-radius:4px; font-size:11px; font-weight:600; }
.dot-pulse { width:7px;height:7px;border-radius:50%;display:inline-block; margin-right:4px; }
.dot-pulse.on { background:#4ade80; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
@media(max-width:1100px){ .grid4{grid-template-columns:repeat(2,1fr)} .grid3{grid-template-columns:1fr} .topo{flex-direction:column;gap:16px} }
</style>
