<script setup>
const fmtList = ['YOLO', 'COCO', 'VOC', 'JSON']
const infoItems = [
  { label:'数据集名称', value:'Construction_Safety_Dataset_V1', mono:true },
  { label:'数据量', value:'9,500', cls:'blue' },
  { label:'类别', value:'12 类', cls:'blue' },
  { label:'标注框', value:'125,000', cls:'blue' },
  { label:'输出格式', value:'YOLO / COCO / VOC / JSON' },
  { label:'目标节点', value:'B企业 · 模型训练中心' },
  { label:'创建时间', value:'2026-06-21 10:30' },
  { label:'同步状态', value:'已连接 B 节点', cls:'green' },
]
</script>

<template>
  <div class="module">
    <div class="m-header">
      <h2><span class="bar"></span>数据集生成中心</h2>
      <p>生成 AI 训练数据集并输出给 B 企业节点</p>
    </div>

    <!-- 数据集信息 -->
    <div class="tech-card corner" style="margin-bottom:18px">
      <h3>📦 数据集信息</h3>
      <div class="info-grid">
        <div v-for="it in infoItems" :key="it.label" class="info-row">
          <span class="ir-label">{{ it.label }}</span>
          <span :class="['ir-val', it.cls||'', it.mono?'mono':'']">{{ it.value }}</span>
        </div>
      </div>
    </div>

    <!-- 格式支持 + 操作 -->
    <div class="grid2">
      <div class="tech-card corner">
        <h3>📄 格式支持</h3>
        <div class="fmt-grid">
          <div v-for="f in fmtList" :key="f" class="fmt-card">
            <span class="fmt-icon">📦</span>
            <span class="fmt-name">{{ f }}</span>
          </div>
        </div>
      </div>
      <div class="tech-card corner">
        <h3>⚡ 操作</h3>
        <div class="action-list">
          <button class="act-btn primary">⚙️ 生成数据集</button>
          <button class="act-btn">📥 下载数据集</button>
          <button class="act-btn">🔄 同步至 B 节点</button>
        </div>
        <div class="sync-info">
          <span class="sdot on"></span> B 节点连接正常 · 就绪同步
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid2 { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0 0 14px; font-size:14px; color:#fff; }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }

.info-grid { display:grid; grid-template-columns:1fr 1fr; gap:0; }
.info-row { display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid rgba(30,144,255,.1); font-size:13px; }
.ir-label { color:#9ca3af; } .ir-val { color:#e5e7eb; } .ir-val.green { color:#4ade80; } .ir-val.blue { color:#60a5fa;font-weight:600; }
.mono { font-family:monospace; font-size:12px;color:#93c5fd; }

.fmt-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.fmt-card { background:rgba(30,144,255,.05);border:1px solid rgba(30,144,255,.2);border-radius:8px;padding:16px;text-align:center;transition:.3s; }
.fmt-card:hover { border-color:rgba(30,144,255,.5);transform:translateY(-2px); }
.fmt-icon { font-size:28px;display:block;margin-bottom:6px; } .fmt-name { font-size:13px;color:#e5e7eb;font-weight:600; }

.action-list { display:flex; flex-direction:column; gap:10px; }
.act-btn { width:100%; padding:12px; border:1px solid rgba(30,144,255,.3); border-radius:8px; background:rgba(30,144,255,.15); color:#60a5fa; font-size:13px;font-weight:600; cursor:pointer; transition:.3s; }
.act-btn:hover { background:rgba(30,144,255,.3); }
.act-btn.primary { background:rgba(30,144,255,.3);border-color:rgba(30,144,255,.5); }
.act-btn.primary:hover { background:rgba(30,144,255,.5); }
.sync-info { margin-top:14px; font-size:12px;color:#4ade80; display:flex;align-items:center;gap:8px; }
.sdot { width:7px;height:7px;border-radius:50%;flex-shrink:0; } .sdot.on { background:#4ade80;animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
@media(max-width:1000px){ .grid2{grid-template-columns:1fr} .info-grid{grid-template-columns:1fr} }
</style>
