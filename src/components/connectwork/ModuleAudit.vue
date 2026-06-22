<script setup>
const cards = [
  { label:'今日审计日志', num:'15,847', sub:'条操作记录', cls:'blue' },
  { label:'上链存证', num:'100%', sub:'全量区块链存证', cls:'green' },
  { label:'本月计量调用', num:'86,429', sub:'次数据调用', cls:'blue' },
  { label:'安全告警', num:'2', sub:'本月待处理', cls:'yellow' },
]
const barData = [
  { date:'06-12', h:60 }, { date:'06-13', h:75 }, { date:'06-14', h:65 },
  { date:'06-15', h:80 }, { date:'06-16', h:88 }, { date:'06-17', h:72 }, { date:'今日', h:95, active:true },
]
const metrics = [
  { type:'数据集查询', count:'52,341', pct:60, cls:'blue' },
  { type:'API 服务调用', count:'28,156', pct:33, cls:'green' },
  { type:'模型计算任务', count:'5,932', pct:7, cls:'purple' },
]
const logs = [
  { time:'22:51:32', type:'数据访问', tc:'green', msg:'用户「李研究员」通过合约 CT-2026-0523-0087 访问「桥梁健康监测数据集」', result:'✓ 合规通过', rc:'green' },
  { time:'22:48:15', type:'合约校验', tc:'blue', msg:'合约 CT-2026-0523-0087 调用次数校验通过，剩余 6,759 次', result:'✓ 校验通过', rc:'green' },
  { time:'22:45:08', type:'沙箱计算', tc:'purple', msg:'安全沙箱执行统计分析任务，输出聚合结果，原始数据未出域', result:'✓ 执行完成', rc:'green' },
  { time:'22:42:33', type:'身份认证', tc:'yellow', msg:'连接器「省交科院-conn-001」双向 TLS 认证成功，建立加密通道', result:'✓ 认证成功', rc:'green' },
  { time:'22:38:19', type:'安全告警', tc:'yellow', msg:'检测到异常 IP 尝试连接，已自动拒绝并记录（IP: 219.150.xx.xx）', result:'⚠ 已拦截', rc:'yellow', warn:true },
  { time:'22:35:47', type:'存证上链', tc:'cyan', msg:'批次 20260618-2235 共 1,248 条审计日志完成区块链存证', result:'✓ 上链成功', rc:'green' },
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>审计、计量与运维监控</h2><p>全链路操作可追溯、可追责、可计量，支撑数据资产结算</p></div>

    <div class="grid4">
      <div v-for="c in cards" :key="c.label" class="data-card corner">
        <span class="dc-label">{{ c.label }}</span>
        <span :class="['dc-num', c.cls]">{{ c.num }}</span>
        <span class="dc-sub">{{ c.sub }}</span>
      </div>
    </div>

    <!-- 左右：柱状图 + 计量 -->
    <div class="grid2-23">
      <div class="tech-card corner">
        <div class="card-head"><h3>📊 近7日数据调用量趋势</h3><span class="sub-t">单位：次</span></div>
        <div class="bar-chart">
          <div v-for="b in barData" :key="b.date" class="bar-col">
            <div class="bar-fill" :style="{height:b.h+'%'}" :class="{active:b.active}"></div>
            <span class="bar-date" :class="{active:b.active}">{{ b.date }}</span>
          </div>
        </div>
      </div>

      <div class="tech-card corner">
        <h3>📈 本月计量统计</h3>
        <div class="metric-list">
          <div v-for="m in metrics" :key="m.type" :class="['m-item', m.cls]">
            <div class="m-row"><span class="m-type">{{ m.type }}</span><span :class="['m-count', m.cls]">{{ m.count }} 次</span></div>
            <div class="prog-track"><div class="prog-fill" :class="m.cls" :style="{width:m.pct+'%'}"></div></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 审计日志 -->
    <div class="tech-card corner" style="margin-top:18px">
      <div class="card-head">
        <h3>📜 实时审计日志</h3>
        <span class="live-tag"><span class="dot-pulse on"></span> 实时更新中</span>
      </div>
      <div class="log-list">
        <div v-for="(l,i) in logs" :key="i" class="log-item" :class="{warn:l.warn}">
          <span class="log-time">{{ l.time }}</span>
          <span :class="['tag', l.tc]">{{ l.type }}</span>
          <span class="log-msg">{{ l.msg }}</span>
          <span :class="['log-result', l.rc]">{{ l.result }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid4 { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:20px; }
.grid2-23 { display:grid; grid-template-columns:2fr 1fr; gap:18px; }
.data-card { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:10px; padding:16px; position:relative; transition:.3s; display:flex; flex-direction:column; gap:4px; }
.data-card:hover { border-color:rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.15); }
.dc-label { font-size:11px; color:#9ca3af; }
.dc-num { font-size:22px; font-weight:700; }
.dc-num.blue { color:#60a5fa; text-shadow:0 0 10px rgba(96,165,250,.5); }
.dc-num.green { color:#4ade80; text-shadow:0 0 8px rgba(74,222,128,.4); }
.dc-num.yellow { color:#facc15; text-shadow:0 0 8px rgba(250,204,21,.4); }
.dc-sub { font-size:11px; color:#6b7280; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0; font-size:14px; color:#fff; }
.card-head { display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; }
.sub-t { font-size:11px; color:#9ca3af; }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }

/* Bar chart */
.bar-chart { display:flex; align-items:flex-end; justify-content:space-around; height:170px; gap:6px; }
.bar-col { flex:1; display:flex; flex-direction:column; align-items:center; height:100%; justify-content:flex-end; gap:8px; }
.bar-fill { width:100%; border-radius:4px 4px 0 0; background:linear-gradient(180deg,#1e90ff,#0d47a1); box-shadow:0 0 8px rgba(30,144,255,.4); transition:height .4s; }
.bar-fill.active { background:linear-gradient(180deg,#60a5fa,#1d4ed8); box-shadow:0 0 14px rgba(96,165,250,.6); }
.bar-date { font-size:10px; color:#9ca3af; } .bar-date.active { color:#93c5fd; }

/* Metrics */
.metric-list { display:flex; flex-direction:column; gap:14px; }
.m-item { background:rgba(30,144,255,.05); border:1px solid rgba(30,144,255,.2); border-radius:8px; padding:12px; }
.m-item.blue { background:rgba(96,165,250,.05); border-color:rgba(96,165,250,.2); }
.m-item.green { background:rgba(74,222,128,.05); border-color:rgba(74,222,128,.2); }
.m-item.purple { background:rgba(192,132,252,.05); border-color:rgba(192,132,252,.2); }
.m-row { display:flex; justify-content:space-between; margin-bottom:6px; }
.m-type { font-size:13px;color:#e5e7eb; }
.m-count { font-size:17px;font-weight:700; }
.m-count.blue{color:#60a5fa}.m-count.green{color:#4ade80}.m-count.purple{color:#c084fc}
.prog-track { height:6px;background:rgba(30,58,138,.5);border-radius:99px;overflow:hidden; }
.prog-fill { height:100%;background:linear-gradient(90deg,#1e90ff,#00d4ff);border-radius:99px;box-shadow:0 0 8px rgba(30,144,255,.4); }
.prog-fill.green { background:linear-gradient(90deg,#4ade80,#22c55e); box-shadow:0 0 8px rgba(74,222,128,.4); }
.prog-fill.purple { background:linear-gradient(90deg,#c084fc,#a855f7); box-shadow:0 0 8px rgba(192,132,252,.4); }

/* Log list */
.live-tag { font-size:11px;color:#4ade80; display:flex;align-items:center;gap:6px; }
.log-list { max-height:240px; overflow-y:auto; display:flex;flex-direction:column;gap:8px; }
.log-item { display:flex;align-items:center;gap:14px; background:rgba(30,144,255,.05); border:1px solid rgba(30,144,255,.1); border-radius:8px; padding:10px 12px; font-size:12px; }
.log-item.warn { background:rgba(250,204,21,.05); border-color:rgba(250,204,21,.2); }
.log-time { color:#6b7280; font-family:monospace; font-size:11px; flex-shrink:0; width:65px; }
.log-msg { color:#d1d5db; flex:1; }
.log-result { flex-shrink:0; font-weight:600; }
.log-result.green { color:#4ade80; } .log-result.yellow { color:#facc15; }

.tag { padding:3px 8px;border-radius:4px;font-size:11px;font-weight:600; flex-shrink:0; }
.tag.green { background:rgba(74,222,128,.1); color:#4ade80; } .tag.blue { background:rgba(96,165,250,.1); color:#60a5fa; }
.tag.purple { background:rgba(192,132,252,.1); color:#c084fc; } .tag.yellow { background:rgba(250,204,21,.1); color:#facc15; }
.tag.cyan { background:rgba(34,211,238,.1); color:#22d3ee; }
.dot-pulse { width:7px;height:7px;border-radius:50%;display:inline-block; }
.dot-pulse.on { background:#4ade80; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
@media(max-width:1100px){ .grid4{grid-template-columns:repeat(2,1fr)} .grid2-23{grid-template-columns:1fr} }
</style>
