<script setup>
const rules = [
  { label:'清晰度', score:92, pct:92 },
  { label:'分辨率', score:88, pct:88 },
  { label:'目标完整性', score:76, pct:76 },
  { label:'场景覆盖率', score:85, pct:85 },
  { label:'标签完整度', score:95, pct:95 },
]
const stats = [
  { label:'总样本', num:'12,345', cls:'blue' },
  { label:'可训练', num:'9,876', cls:'green' },
  { label:'淘汰', num:'2,469', cls:'red' },
  { label:'合格率', num:'80%', cls:'yellow' },
]
</script>

<template>
  <div class="module">
    <div class="m-header">
      <h2><span class="bar"></span>样本筛选中心</h2>
      <p>筛选可用于 AI 训练的高质量数据</p>
    </div>

    <!-- 统计卡片 -->
    <div class="grid4">
      <div v-for="s in stats" :key="s.label" class="stat-card corner">
        <span class="sc-label">{{ s.label }}</span>
        <span :class="['sc-num', s.cls]">{{ s.num }}</span>
      </div>
    </div>

    <!-- 筛选规则 + 操作 -->
    <div class="grid2">
      <div class="tech-card corner">
        <h3>🎯 筛选规则</h3>
        <div class="rule-list">
          <div v-for="r in rules" :key="r.label" class="rule-item">
            <div class="rule-row">
              <span class="rule-name">{{ r.label }}</span>
              <span :class="['rule-score', r.score>=90?'green':r.score>=80?'blue':'yellow']">{{ r.score }}分</span>
            </div>
            <div class="prog-track"><div class="prog-fill" :style="{width:r.pct+'%'}" :class="r.score>=90?'green':''"></div></div>
          </div>
        </div>
      </div>
      <div class="tech-card corner">
        <h3>⚡ 批量操作</h3>
        <div class="action-list">
          <button class="act-btn">🤖 自动筛选</button>
          <button class="act-btn">👁️ 人工复核</button>
          <button class="act-btn">📥 导出样本</button>
        </div>
        <div class="summary-box">
          <div class="sum-row"><span>筛选状态</span><span class="green">已完成</span></div>
          <div class="sum-row"><span>上次筛选</span><span>2026-06-21 08:30</span></div>
          <div class="sum-row"><span>筛选耗时</span><span>3.2 秒</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid4 { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:20px; }
.grid2 { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
.stat-card { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:10px; padding:18px; position:relative; transition:.3s; display:flex; flex-direction:column; gap:4px; }
.stat-card:hover { border-color:rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.15); transform:translateY(-2px); }
.sc-label { font-size:11px;color:#9ca3af; } .sc-num { font-size:24px;font-weight:700; }
.sc-num.blue { color:#60a5fa;text-shadow:0 0 10px rgba(96,165,250,.5); } .sc-num.green { color:#4ade80;text-shadow:0 0 8px rgba(74,222,128,.4); }
.sc-num.red { color:#f87171;text-shadow:0 0 8px rgba(248,113,113,.4); } .sc-num.yellow { color:#facc15;text-shadow:0 0 8px rgba(250,204,21,.4); }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0 0 14px; font-size:14px; color:#fff; }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }

.rule-list { display:flex; flex-direction:column; gap:12px; }
.rule-row { display:flex; justify-content:space-between; font-size:13px; margin-bottom:4px; }
.rule-name { color:#e5e7eb; } .rule-score { font-weight:600; } .rule-score.green{color:#4ade80}.rule-score.blue{color:#60a5fa}.rule-score.yellow{color:#facc15}
.prog-track { height:6px;background:rgba(30,58,138,.5);border-radius:99px;overflow:hidden; }
.prog-fill { height:100%;background:linear-gradient(90deg,#1e90ff,#00d4ff);border-radius:99px;box-shadow:0 0 8px rgba(30,144,255,.4); }
.prog-fill.green { background:linear-gradient(90deg,#4ade80,#22c55e); box-shadow:0 0 8px rgba(74,222,128,.4); }
.action-list { display:flex; flex-direction:column; gap:10px; margin-bottom:16px; }
.act-btn { width:100%; padding:12px; border:1px solid rgba(30,144,255,.3); border-radius:8px; background:rgba(30,144,255,.15); color:#60a5fa; font-size:13px;font-weight:600; cursor:pointer; transition:.3s; }
.act-btn:hover { background:rgba(30,144,255,.3); }
.summary-box { background:rgba(30,144,255,.05);border:1px solid rgba(30,144,255,.2);border-radius:8px;padding:12px; }
.sum-row { display:flex; justify-content:space-between; font-size:12px; color:#d1d5db; padding:4px 0; }
.green { color:#4ade80; }
@media(max-width:1000px){ .grid4{grid-template-columns:repeat(2,1fr)} .grid2{grid-template-columns:1fr} }
</style>
