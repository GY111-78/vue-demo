<script setup>
const groups = [
  { title:'📡 中台数据指标', items:[
    {l:'实时连接状态',v:'已连接',c:'green'},{l:'今日同步条数',v:'12,856',c:'blue'},{l:'缓存数据总量',v:'3.2GB',c:'blue'},{l:'待同步任务',v:'3',c:'yellow'}
  ]},
  { title:'🔌 连接器交互指标', items:[
    {l:'已接入建设公司',v:'8',c:'blue'},{l:'活跃通信通道',v:'12',c:'green'},{l:'今日上行视频流',v:'156',c:'blue'},{l:'下行分析结果',v:'2,340',c:'green'}
  ]},
  { title:'🤖 AI图像识别指标', items:[
    {l:'今日处理视频路数',v:'24',c:'blue'},{l:'识别成功量',v:'18,520',c:'green'},{l:'安全异常告警',v:'15',c:'red'},{l:'平均推理耗时',v:'86ms',c:'blue'}
  ]},
  { title:'🖥️ 运行状态', items:[
    {l:'CPU 占用',v:'47%'},{l:'内存占用',v:'62%'},{l:'存储使用率',v:'38%'},{l:'服务运行时长',v:'127天',c:'green'}
  ]},
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>节点总览看板</h2><p>机器人企业协同数据节点运行概览</p></div>
    <div v-for="(g,gi) in groups" :key="gi" class="group">
      <h4 class="group-title">{{ g.title }}</h4>
      <div class="grid4">
        <div v-for="it in g.items" :key="it.l" class="data-card corner">
          <span class="dc-label">{{ it.l }}</span>
          <span :class="['dc-num', it.c||'']">{{ it.v }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid4 { display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
.group { margin-bottom:20px; }
.group-title { font-size:13px; color:#93c5fd; margin:0 0 10px; }
.data-card { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:10px; padding:14px; position:relative; transition:.3s; display:flex; flex-direction:column; gap:4px; }
.data-card:hover { border-color:rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.15);transform:translateY(-2px); }
.dc-label { font-size:11px;color:#9ca3af; } .dc-num { font-size:20px;font-weight:700;color:#60a5fa;text-shadow:0 0 10px rgba(96,165,250,.5); }
.dc-num.green { color:#4ade80;text-shadow:0 0 8px rgba(74,222,128,.4); } .dc-num.yellow{color:#facc15} .dc-num.red{color:#f87171}
.corner::before,.corner::after{content:'';position:absolute;width:12px;height:12px;pointer-events:none}
.corner::before{top:0;left:0;border-top:2px solid #1e90ff;border-left:2px solid #1e90ff}
.corner::after{bottom:0;right:0;border-bottom:2px solid #1e90ff;border-right:2px solid #1e90ff}
.m-header{margin-bottom:22px}.m-header h2{margin:0 0 4px;font-size:17px;color:#fff;display:flex;align-items:center;gap:10px}
.bar{display:inline-block;width:4px;height:20px;background:#1e90ff;border-radius:2px}.m-header p{margin:0;font-size:13px;color:#9ca3af}
@media(max-width:1000px){.grid4{grid-template-columns:repeat(2,1fr)}}
</style>
