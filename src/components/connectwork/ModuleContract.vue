<script setup>
const cards = [
  { label:'生效中合约', num:'48', sub:'份数字合约', cls:'blue' },
  { label:'今日履约次数', num:'2,847', sub:'合规执行率 100%', cls:'blue', sc:'green' },
  { label:'违规拦截', num:'0', sub:'本月累计', cls:'red' },
  { label:'沙箱计算任务', num:'156', sub:'运行中 12 个', cls:'purple' },
]
const constraints = [
  { t:'使用主体限制', d:'仅限省交科院「桥梁检测课题组」5 名授权研究员使用' },
  { t:'时效限制', d:'有效期：2026-05-23 至 2026-08-23（90 天）' },
  { t:'使用场景限制', d:'仅限桥梁安全课题研究，不得用于商业用途或其他项目' },
  { t:'输出限制', d:'仅允许输出聚合统计结果，单条明细数据不可导出，原始数据不出本地' },
  { t:'调用次数限制', d:'累计最大调用 10,000 次，单日不超过 500 次', prog:true, used:3241, max:10000 },
]
const steps = [
  { n:1, t:'数据请求接入', d:'消费方连接器发起数据访问请求，携带身份凭证与合约编号' },
  { n:2, t:'合约校验引擎', d:'实时校验：身份是否合法、是否在有效期内、是否超调用次数、场景是否匹配' },
  { n:3, t:'数据沙箱加载', d:'原始数据加载至连接器本地安全沙箱，外部无法直接访问明文' },
  { n:4, t:'计算执行与脱敏', d:'在沙箱内执行计算逻辑，按合约规则对输出结果进行脱敏、聚合、去标识化处理' },
  { n:5, t:'安全交付 + 存证', d:'加密传输计算结果，全操作日志上链存证，同步计量计费数据', done:true },
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>数字合约解析与履约控制</h2><p>合约刚性执行，动态拦截违规请求，数据使用全程可控</p></div>

    <div class="grid4">
      <div v-for="c in cards" :key="c.label" class="data-card corner">
        <span class="dc-label">{{ c.label }}</span>
        <span :class="['dc-num', c.cls]">{{ c.num }}</span>
        <span :class="['dc-sub', c.sc]">{{ c.sub }}</span>
      </div>
    </div>

    <div class="grid2">
      <!-- 合约约束条件 -->
      <div class="tech-card corner">
        <h3>📜 合约约束条件（示例）</h3>
        <div class="contract-info">
          <div class="ci-row"><span class="ci-label">合约编号：</span><span class="mono">CT-2026-0523-0087</span></div>
          <div class="ci-name">「桥梁健康监测数据」联合分析合约</div>
          <div class="ci-party">甲方：山西路桥集团 ｜ 乙方：省交通科学研究院</div>
        </div>
        <div class="constraint-list">
          <div v-for="(c,i) in constraints" :key="i" class="cst-item">
            <div class="cst-icon">✓</div>
            <div class="cst-body">
              <div class="cst-title">{{ c.t }}</div>
              <div class="cst-desc">{{ c.d }}</div>
              <div v-if="c.prog" class="prog-wrap">
                <div class="prog-info"><span>已使用 {{ c.used.toLocaleString() }} / {{ c.max.toLocaleString() }} 次</span><span>{{ Math.round(c.used/c.max*100) }}%</span></div>
                <div class="prog-track"><div class="prog-fill" :style="{width:(c.used/c.max*100)+'%'}"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 履约流程 -->
      <div class="tech-card corner">
        <h3>⚡ 合约履约执行流程</h3>
        <div class="timeline">
          <div v-for="(s,i) in steps" :key="i" class="tl-step" :class="{last:i===steps.length-1}">
            <div :class="['tl-circle', s.done?'done':'']">{{ s.done ? '✓' : s.n }}</div>
            <div class="tl-content">
              <div class="tl-title">{{ s.n }}. {{ s.t }}</div>
              <div class="tl-desc">{{ s.d }}</div>
            </div>
          </div>
        </div>
        <div class="block-warn">
          <div class="bw-title">⚠️ 违规自动阻断机制</div>
          <div class="bw-desc">任一约束条件不满足时，连接器立即阻断数据流，返回拒绝响应，并触发安全告警。所有阻断行为同步审计日志。</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid4 { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:20px; }
.grid2 { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
.data-card { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:10px; padding:16px; position:relative; transition:.3s; display:flex; flex-direction:column; gap:4px; }
.data-card:hover { border-color:rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.15); }
.dc-label { font-size:11px; color:#9ca3af; } .dc-num { font-size:22px; font-weight:700; }
.dc-num.blue { color:#60a5fa; text-shadow:0 0 10px rgba(96,165,250,.5); } .dc-num.red { color:#f87171; text-shadow:0 0 10px rgba(248,113,113,.5); }
.dc-num.purple { color:#c084fc; text-shadow:0 0 10px rgba(192,132,252,.5); }
.dc-sub { font-size:11px; color:#6b7280; } .dc-sub.green { color:#4ade80; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0 0 14px; font-size:14px; color:#fff; }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }

.contract-info { background:rgba(30,144,255,.05); border:1px solid rgba(30,144,255,.2); border-radius:8px; padding:14px; margin-bottom:14px; }
.ci-row { font-size:11px; color:#9ca3af; margin-bottom:4px; }
.ci-name { font-size:13px; color:#e5e7eb; margin-bottom:4px; }
.ci-party { font-size:11px; color:#9ca3af; }
.mono { font-family:monospace; color:#93c5fd; font-size:11px; }

.constraint-list { display:flex; flex-direction:column; gap:10px; }
.cst-item { display:flex; gap:10px; background:rgba(74,222,128,.05); border:1px solid rgba(74,222,128,.2); border-radius:8px; padding:12px; }
.cst-icon { width:24px;height:24px;border-radius:50%;background:rgba(74,222,128,.2);color:#4ade80;display:flex;align-items:center;justify-content:center;font-size:12px;flex-shrink:0; }
.cst-title { font-size:13px;color:#e5e7eb; }
.cst-desc { font-size:11px;color:#9ca3af; margin-top:2px; }
.prog-wrap { margin-top:8px; }
.prog-info { display:flex; justify-content:space-between; font-size:11px; color:#9ca3af; margin-bottom:4px; }
.prog-track { height:6px;background:rgba(30,58,138,.5);border-radius:99px;overflow:hidden; }
.prog-fill { height:100%;background:linear-gradient(90deg,#1e90ff,#00d4ff);border-radius:99px;box-shadow:0 0 8px rgba(30,144,255,.4); }

/* Timeline */
.timeline { position:relative; padding-left:0; }
.tl-step { display:flex; gap:14px; padding-bottom:16px; position:relative; }
.tl-step::before { content:''; position:absolute; left:15px; top:32px; bottom:0; width:2px; background:rgba(30,144,255,.3); }
.tl-step.last::before { display:none; }
.tl-circle { width:32px;height:32px;border-radius:50%;background:rgba(30,144,255,.2);border:1px solid rgba(30,144,255,.5);color:#60a5fa;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;z-index:2; }
.tl-circle.done { background:rgba(74,222,128,.2);border-color:rgba(74,222,128,.5);color:#4ade80; }
.tl-title { font-size:13px;color:#e5e7eb;font-weight:500; } .tl-desc { font-size:11px;color:#9ca3af;margin-top:3px; }

.block-warn { margin-top:16px; background:rgba(248,113,113,.05);border:1px solid rgba(248,113,113,.2);border-radius:8px;padding:12px; }
.bw-title { font-size:13px;color:#f87171;margin-bottom:4px; } .bw-desc { font-size:11px;color:#9ca3af; }

@media(max-width:1100px){ .grid4{grid-template-columns:repeat(2,1fr)} .grid2{grid-template-columns:1fr} }
</style>
