<script setup>
const stats = [
  { type:'数据库', num:'8', icon:'🗄️', cls:'blue' },
  { type:'文件资源', num:'24', icon:'📄', cls:'green' },
  { type:'API 接口', num:'15', icon:'🔌', cls:'purple' },
  { type:'IoT 设备', num:'326', icon:'⚡', cls:'yellow' },
  { type:'业务系统', num:'6', icon:'🖥️', cls:'cyan' },
]
const tableData = [
  { name:'ERP 财务数据库', type:'MySQL', tcls:'blue', addr:'10.0.1.25:3306/erp_finance', vol:'128 万条', level:'重要', lvl:'orange', status:'正常' },
  { name:'MES 生产系统', type:'Oracle', tcls:'blue', addr:'10.0.2.18:1521/mes_prod', vol:'856 万条', level:'一般', lvl:'yellow', status:'正常' },
  { name:'桥梁监测 IoT', type:'MQTT', tcls:'green', addr:'iot.shanxiluqiao.cn:1883', vol:'实时流', level:'一般', lvl:'yellow', status:'正常' },
  { name:'收费系统接口', type:'REST API', tcls:'purple', addr:'api.toll.shanxiluqiao.cn', vol:'日增 5 万', level:'重要', lvl:'orange', status:'正常' },
  { name:'工程文档库', type:'对象存储', tcls:'cyan', addr:'s3-docs.shanxiluqiao.cn', vol:'2.3TB', level:'核心', lvl:'red', status:'正常' },
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>本地数据资源接入适配</h2><p>多源异构数据源统一接入，屏蔽差异，标准化封装</p></div>

    <!-- 5 统计卡片 -->
    <div class="grid5">
      <div v-for="s in stats" :key="s.type" class="data-card corner center">
        <div :class="['icon-box', s.cls]">{{ s.icon }}</div>
        <span class="dc-num">{{ s.num }}</span>
        <span class="dc-label">{{ s.type }}</span>
      </div>
    </div>

    <!-- 数据表格 -->
    <div class="tech-card corner">
      <div class="card-head">
        <h3>📊 已接入数据源列表</h3>
        <div class="btn-group">
          <button class="tb-btn">+ 新增数据源</button>
          <button class="tb-btn">元数据采集</button>
        </div>
      </div>
      <table>
        <thead><tr><th>数据源名称</th><th>类型</th><th>连接地址</th><th>数据量</th><th>分级分类</th><th>状态</th></tr></thead>
        <tbody>
          <tr v-for="r in tableData" :key="r.name">
            <td class="white">{{ r.name }}</td>
            <td><span :class="['tag', r.tcls]">{{ r.type }}</span></td>
            <td class="mono">{{ r.addr }}</td>
            <td>{{ r.vol }}</td>
            <td><span :class="['tag', r.lvl]">{{ r.level }}</span></td>
            <td><span class="dot-pulse on"></span> ● {{ r.status }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.grid5 { display:grid; grid-template-columns:repeat(5,1fr); gap:14px; margin-bottom:20px; }
.data-card { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:10px; padding:16px; position:relative; transition:.3s; display:flex; flex-direction:column; gap:4px; }
.data-card:hover { border-color:rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.15); }
.data-card.center { align-items:center; text-align:center; }
.icon-box { width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:22px;margin-bottom:6px; }
.icon-box.blue { background:rgba(96,165,250,.2); } .icon-box.green { background:rgba(74,222,128,.2); }
.icon-box.purple { background:rgba(192,132,252,.2); } .icon-box.yellow { background:rgba(250,204,21,.2); }
.icon-box.cyan { background:rgba(34,211,238,.2); }
.dc-num { font-size:22px;font-weight:700;color:#fff; }
.dc-label { font-size:11px;color:#9ca3af; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0; font-size:14px; color:#fff; }
.card-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; }
.btn-group { display:flex; gap:8px; }
.tb-btn { font-size:11px; background:rgba(30,144,255,.2); color:#60a5fa; border:1px solid rgba(30,144,255,.3); border-radius:6px; padding:4px 12px; cursor:pointer; transition:.3s; }
.tb-btn:hover { background:rgba(30,144,255,.35); }
table { width:100%; border-collapse:collapse; font-size:13px; }
th { text-align:left; color:#9ca3af; font-size:11px; padding-bottom:10px; border-bottom:1px solid rgba(30,144,255,.2); }
td { padding:10px 0; color:#d1d5db; border-bottom:1px solid rgba(30,144,255,.1); }
tr:last-child td { border-bottom:none; }
.white { color:#e5e7eb; font-weight:500; }
.mono { font-family:monospace; font-size:11px; color:#9ca3af; }

.tag { padding:3px 8px;border-radius:4px;font-size:11px;font-weight:600; }
.tag.blue { background:rgba(96,165,250,.1); color:#60a5fa; } .tag.green { background:rgba(74,222,128,.1); color:#4ade80; }
.tag.purple { background:rgba(192,132,252,.1); color:#c084fc; } .tag.orange { background:rgba(251,146,60,.1); color:#fb923c; }
.tag.yellow { background:rgba(250,204,21,.1); color:#facc15; } .tag.red { background:rgba(248,113,113,.1); color:#f87171; }
.tag.cyan { background:rgba(34,211,238,.1); color:#22d3ee; }
.dot-pulse { width:7px;height:7px;border-radius:50%;display:inline-block; margin-right:4px; }
.dot-pulse.on { background:#4ade80; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }
@media(max-width:1100px){ .grid5{grid-template-columns:repeat(3,1fr)} }
</style>
