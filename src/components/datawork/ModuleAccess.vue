<script setup>
const types = [
  { icon:'🎬', label:'视频数据', count:'3,256', cls:'blue' },
  { icon:'🖼️', label:'图片数据', count:'12,480', cls:'green' },
  { icon:'📡', label:'IoT设备数据', count:'8,920', cls:'purple' },
  { icon:'🌡️', label:'传感器数据', count:'45,120', cls:'yellow' },
]
const tableData = [
  { id:'DAT-001', name:'塔吊监控视频-06-15', type:'视频', src:'A企业-工地A', time:'2026-06-15 08:30', size:'256MB', status:'done' },
  { id:'DAT-002', name:'基坑传感器日志-06-15', type:'传感器', src:'A企业-工地B', time:'2026-06-15 09:15', size:'12MB', status:'cleaning' },
  { id:'DAT-003', name:'安全巡检图片集-06-14', type:'图片', src:'A企业-工地A', time:'2026-06-14 14:20', size:'1.2GB', status:'done' },
  { id:'DAT-004', name:'设备运行IoT数据-06-16', type:'IoT', src:'A企业-工地C', time:'2026-06-16 06:00', size:'48MB', status:'wait' },
  { id:'DAT-005', name:'高空作业监控-06-13', type:'视频', src:'A企业-工地A', time:'2026-06-13 11:45', size:'890MB', status:'error' },
]
const statusMap = { wait:'待清洗', cleaning:'清洗中', done:'已完成', error:'异常' }
</script>

<template>
  <div class="module">
    <div class="m-header">
      <h2><span class="bar"></span>数据接入中心</h2>
      <p>接收来自 A 企业节点的原始数据（工地监控视频 / 图片 / 传感器数据）</p>
    </div>

    <!-- 数据类型卡片 -->
    <div class="grid4">
      <div v-for="t in types" :key="t.label" class="type-card" :class="t.cls">
        <span class="tc-icon">{{ t.icon }}</span>
        <span class="tc-num">{{ t.count }}</span>
        <span class="tc-label">{{ t.label }}</span>
      </div>
    </div>

    <!-- 数据列表表格 -->
    <div class="tech-card corner">
      <div class="card-head">
        <h3>📋 数据列表</h3>
        <div class="btn-group">
          <button class="tb-btn">开始治理</button>
          <button class="tb-btn">批量处理</button>
        </div>
      </div>
      <table>
        <thead><tr><th>数据ID</th><th>数据名称</th><th>类型</th><th>来源节点</th><th>上传时间</th><th>数据大小</th><th>状态</th><th>操作</th></tr></thead>
        <tbody>
          <tr v-for="r in tableData" :key="r.id">
            <td class="mono">{{ r.id }}</td>
            <td class="white">{{ r.name }}</td>
            <td><span :class="['tag', r.type==='视频'?'blue':r.type==='传感器'?'yellow':r.type==='图片'?'green':'purple']">{{ r.type }}</span></td>
            <td>{{ r.src }}</td>
            <td>{{ r.time }}</td>
            <td>{{ r.size }}</td>
            <td><span :class="['stag', r.status]">{{ statusMap[r.status] }}</span></td>
            <td><button class="tb-btn sm">查看详情</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.grid4 { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:20px; }
.type-card { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:10px; padding:20px; text-align:center; transition:.3s; display:flex; flex-direction:column; align-items:center; gap:8px; }
.type-card:hover { border-color:rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.15); transform:translateY(-2px); }
.tc-icon { font-size:36px; } .tc-num { font-size:26px;font-weight:700;color:#fff;text-shadow:0 0 10px rgba(96,165,250,.5); }
.tc-label { font-size:12px;color:#9ca3af; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0; font-size:14px; color:#fff; }
.card-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; }
.btn-group { display:flex; gap:8px; }
.tb-btn { font-size:11px; background:rgba(30,144,255,.2); color:#60a5fa; border:1px solid rgba(30,144,255,.3); border-radius:6px; padding:5px 14px; cursor:pointer; transition:.3s; }
.tb-btn:hover { background:rgba(30,144,255,.35); }
.tb-btn.sm { padding:4px 10px; font-size:11px; }
table { width:100%; border-collapse:collapse; font-size:13px; }
th { text-align:left; color:#9ca3af; font-size:11px; padding-bottom:10px; border-bottom:1px solid rgba(30,144,255,.2); }
td { padding:10px 0; color:#d1d5db; border-bottom:1px solid rgba(30,144,255,.1); }
tr:last-child td { border-bottom:none; }
.white { color:#e5e7eb; font-weight:500; } .mono { font-family:monospace; font-size:11px; color:#93c5fd; }
.tag { padding:3px 8px;border-radius:4px;font-size:11px;font-weight:600; }
.tag.blue { background:rgba(96,165,250,.1); color:#60a5fa; } .tag.green { background:rgba(74,222,128,.1); color:#4ade80; }
.tag.purple { background:rgba(192,132,252,.1); color:#c084fc; } .tag.yellow { background:rgba(250,204,21,.1); color:#facc15; }
.stag { padding:4px 10px;border-radius:4px;font-size:11px;font-weight:600; }
.stag.wait { background:rgba(107,114,128,.15); color:#9ca3af; }
.stag.cleaning { background:rgba(96,165,250,.15); color:#60a5fa; animation:pulse 1.5s infinite; }
.stag.done { background:rgba(74,222,128,.15); color:#4ade80; }
.stag.error { background:rgba(248,113,113,.15); color:#f87171; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }
@media(max-width:1000px){ .grid4{grid-template-columns:repeat(2,1fr)} }
</style>
