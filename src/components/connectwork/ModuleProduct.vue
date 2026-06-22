<script setup>
const cards = [
  { label:'已上架数据产品', num:'32', sub:'个标准化产品' },
  { label:'今日访问量', num:'3,847', sub:'↑ 12.5% 较昨日', cls:'green' },
  { label:'目录同步状态', num:'已同步', sub:'全域目录节点', cls:'green' },
  { label:'元码注册量', num:'32', sub:'全局唯一标识' },
]
const legend = [
  { cls:'blue', type:'数据集', count:16, pct:'50%' },
  { cls:'green', type:'API 服务', count:10, pct:'31%' },
  { cls:'purple', type:'模型服务', count:4, pct:'13%' },
  { cls:'yellow', type:'文件包', count:2, pct:'6%' },
]
const top5 = [
  { rank:1, name:'桥梁结构健康监测数据集', type:'数据集', tcls:'blue', calls:'12,458', w:'100%', rc:'yellow' },
  { rank:2, name:'高速收费流水查询 API', type:'API', tcls:'green', calls:'8,932', w:'72%', rc:'gray' },
  { rank:3, name:'工程质量智能评估模型', type:'模型', tcls:'purple', calls:'5,621', w:'45%', rc:'orange' },
  { rank:4, name:'施工进度统计数据集', type:'数据集', tcls:'blue', calls:'3,845', w:'31%', rc:'' },
  { rank:5, name:'物资设备库存查询接口', type:'API', tcls:'green', calls:'2,156', w:'17%', rc:'' },
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>数据产品封装与目录管理</h2><p>数据资源标准化封装为数据产品，全局唯一元码标识，上架目录流通</p></div>
    <div class="grid4">
      <div v-for="c in cards" :key="c.label" class="data-card corner">
        <span class="dc-label">{{ c.label }}</span>
        <span class="dc-num" :class="c.cls">{{ c.num }}</span>
        <span class="dc-sub" :class="c.cls">{{ c.sub }}</span>
      </div>
    </div>

    <!-- 左右：环形图 + TOP5 -->
    <div class="grid2-13">
      <div class="tech-card corner">
        <h3>📊 产品类型分布</h3>
        <div class="donut-wrap">
          <div class="donut"></div>
          <div class="donut-center"><span class="donut-num">32</span><span class="donut-sub">总计</span></div>
        </div>
        <div class="legend-list">
          <div v-for="l in legend" :key="l.type" class="l-item">
            <span :class="['l-dot', l.cls]"></span><span class="l-type">{{ l.type }}</span>
            <span :class="['l-val', l.cls]">{{ l.count }} 个 ({{ l.pct }})</span>
          </div>
        </div>
      </div>

      <div class="tech-card corner">
        <div class="card-head"><h3>🔥 热门数据产品 TOP5</h3><span class="sub-t">近7日调用量</span></div>
        <div class="top-list">
          <div v-for="t in top5" :key="t.rank" class="top-item">
            <div class="top-row">
              <div class="top-left">
                <span :class="['rank', t.rc]">{{ t.rank }}</span>
                <span class="top-name">{{ t.name }}</span>
                <span :class="['tag', t.tcls]">{{ t.type }}</span>
              </div>
              <span class="top-calls">{{ t.calls }} 次</span>
            </div>
            <div class="prog-track"><div class="prog-fill" :style="{width:t.w}"></div></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 产品详情卡片 -->
    <div class="tech-card corner" style="margin-top:18px">
      <div class="card-head">
        <div><div class="prod-name">桥梁结构健康监测数据集</div>
          <div class="prod-meta">
            <span class="mono">DAT-SXLQ-BRIDGE-001</span>
            <span>更新时间：2026-06-17</span>
            <span class="tag green">已上架</span>
          </div>
        </div>
        <div class="btn-group"><button class="tb-btn">编辑</button><button class="tb-btn">下架</button></div>
      </div>
      <div class="grid4-sm">
        <div v-for="(v,k) in { '数据类型':'结构化时序数据', '数据规模':'5,280 万条·12GB', '覆盖范围':'23 座桥梁·3 年', '安全等级':'重要数据（L3）' }" :key="k" class="info-cell">
          <span class="ic-label">{{ k }}</span><span :class="['ic-val', k==='安全等级'?'orange':'']">{{ v }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid4 { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:20px; }
.grid2-13 { display:grid; grid-template-columns:1fr 2fr; gap:18px; }
.grid4-sm { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-top:14px; }
.data-card { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:10px; padding:16px; position:relative; transition:.3s; display:flex; flex-direction:column; gap:4px; }
.data-card:hover { border-color:rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.15); }
.dc-label { font-size:11px; color:#9ca3af; } .dc-num { font-size:22px;font-weight:700;color:#60a5fa;text-shadow:0 0 10px rgba(96,165,250,.5); }
.dc-num.green { color:#4ade80; text-shadow:0 0 8px rgba(74,222,128,.4); } .dc-sub { font-size:11px; color:#6b7280; } .dc-sub.green { color:#4ade80; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0; font-size:14px; color:#fff; }
.card-head { display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px; }
.sub-t { font-size:11px; color:#9ca3af; }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }

/* Donut */
.donut-wrap { display:flex; justify-content:center; position:relative; margin:14px 0; }
.donut { width:120px;height:120px;border-radius:50%; background:conic-gradient(#60a5fa 0% 50%, #4ade80 50% 81%, #c084fc 81% 94%, #facc15 94% 100%); }
.donut-center { position:absolute; top:50%;left:50%;transform:translate(-50%,-50%); text-align:center; background:#0d2137; width:80px;height:80px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center; }
.donut-num { font-size:22px;font-weight:700;color:#fff; } .donut-sub { font-size:10px;color:#9ca3af; }
.legend-list { display:flex; flex-direction:column; gap:6px; }
.l-item { display:flex; align-items:center; gap:8px; font-size:12px; }
.l-dot { width:12px;height:12px;border-radius:2px; flex-shrink:0; }
.l-dot.blue{background:#60a5fa}.l-dot.green{background:#4ade80}.l-dot.purple{background:#c084fc}.l-dot.yellow{background:#facc15}
.l-type { color:#d1d5db; flex:1; } .l-val.blue{color:#60a5fa}.l-val.green{color:#4ade80}.l-val.purple{color:#c084fc}.l-val.yellow{color:#facc15}

/* TOP5 */
.top-list { display:flex; flex-direction:column; gap:14px; }
.top-item { display:flex; flex-direction:column; gap:6px; }
.top-row { display:flex; justify-content:space-between; align-items:center; }
.top-left { display:flex; align-items:center; gap:8px; }
.rank { font-size:12px;font-weight:700;color:#6b7280;min-width:18px; }
.rank.yellow{color:#facc15}.rank.gray{color:#9ca3af}.rank.orange{color:#fb923c}
.top-name { font-size:13px;color:#e5e7eb; } .top-calls { font-size:13px;color:#93c5fd; }
.prog-track { height:7px;background:rgba(30,58,138,.5);border-radius:99px;overflow:hidden; }
.prog-fill { height:100%;background:linear-gradient(90deg,#1e90ff,#00d4ff);border-radius:99px;box-shadow:0 0 8px rgba(30,144,255,.4); }

.tag { padding:3px 8px;border-radius:4px;font-size:11px;font-weight:600; }
.tag.blue { background:rgba(96,165,250,.1); color:#60a5fa; } .tag.green { background:rgba(74,222,128,.1); color:#4ade80; }
.prod-name { font-size:15px;color:#fff;font-weight:500;margin-bottom:4px; }
.prod-meta { display:flex; gap:12px; font-size:11px; color:#9ca3af; align-items:center; flex-wrap:wrap; }
.mono { font-family:monospace; font-size:11px; color:#93c5fd; }
.btn-group { display:flex; gap:8px; }
.tb-btn { font-size:11px; background:rgba(30,144,255,.2); color:#60a5fa; border:1px solid rgba(30,144,255,.3); border-radius:6px; padding:4px 12px; cursor:pointer; transition:.3s; }
.tb-btn:hover { background:rgba(30,144,255,.35); }
.info-cell { background:rgba(30,144,255,.05); border:1px solid rgba(30,144,255,.1); border-radius:8px; padding:12px; display:flex; flex-direction:column; gap:4px; }
.ic-label { font-size:11px;color:#9ca3af; } .ic-val { font-size:13px;color:#e5e7eb; } .ic-val.orange { color:#fb923c; }

@media(max-width:1100px){ .grid4{grid-template-columns:repeat(2,1fr)} .grid2-13{grid-template-columns:1fr} .grid4-sm{grid-template-columns:repeat(2,1fr)} }
</style>
