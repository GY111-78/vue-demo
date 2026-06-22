<script setup>
const steps = [
  { n:1, label:'原始数据', done:true },
  { n:2, label:'去重处理', done:true },
  { n:3, label:'格式统一', done:true },
  { n:4, label:'异常检测', done:true },
  { n:5, label:'缺失值补全', active:true },
  { n:6, label:'噪声过滤', done:false },
  { n:7, label:'标准化输出', done:false },
  { n:8, label:'质量评分', done:false },
]
const switches = [
  { label:'去重处理', on:true },
  { label:'格式统一', on:true },
  { label:'数据校验', on:true },
  { label:'异常检测', on:true },
  { label:'空值处理', on:true },
  { label:'数据脱敏', on:true },
]
const logLines = [
  '[14:21:01] ✓ 开始清洗任务',
  '[14:21:08] ✓ 检测重复数据 — 发现 23 条重复',
  '[14:21:11] ✓ 删除异常样本 — 移除 5 条异常',
  '[14:21:17] 🔄 标准化处理中…',
  '[14:21:21] ⏳ 质量评分计算中…',
]
</script>

<template>
  <div class="module">
    <div class="m-header">
      <h2><span class="bar"></span>数据清洗中心</h2>
      <p>对原始数据进行自动化清洗与标准化处理</p>
    </div>

    <div class="grid2-13">
      <!-- 清洗流程图 -->
      <div class="tech-card corner">
        <h3>🔄 清洗流程</h3>
        <div class="flow">
          <div v-for="(s,i) in steps" :key="i" class="flow-step" :class="{active:s.active,done:s.done,pending:!s.done&&!s.active,last:i===steps.length-1}">
            <div class="fs-circle">{{ s.done ? '✓' : s.n }}</div>
            <div class="fs-line" v-if="i<steps.length-1"></div>
            <span class="fs-label">{{ s.label }}</span>
          </div>
        </div>
      </div>

      <!-- 功能开关 + 日志 -->
      <div>
        <div class="tech-card corner" style="margin-bottom:16px">
          <h3>⚙️ 功能开关</h3>
          <div class="switch-grid">
            <div v-for="sw in switches" :key="sw.label" class="switch-item">
              <span>{{ sw.label }}</span>
              <span class="sw-track on"><span class="sw-thumb"></span></span>
            </div>
          </div>
        </div>

        <div class="tech-card corner">
          <h3>📜 清洗日志</h3>
          <div class="prog-row">
            <span>进度</span><span class="blue-t">87%</span>
          </div>
          <div class="prog-track"><div class="prog-fill" style="width:87%"></div></div>
          <div class="log-lines">
            <div v-for="(l,i) in logLines" :key="i" class="log-line">{{ l }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid2-13 { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0 0 14px; font-size:14px; color:#fff; }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }

/* Flow */
.flow { display:flex; flex-direction:column; }
.flow-step { display:flex; align-items:center; gap:14px; padding:6px 0; position:relative; }
.fs-circle { width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;z-index:2;
  background:rgba(30,58,138,.5);border:1px solid rgba(30,144,255,.2);color:#6b7280; }
.flow-step.done .fs-circle { background:rgba(74,222,128,.2);border-color:rgba(74,222,128,.5);color:#4ade80; }
.flow-step.active .fs-circle { background:rgba(30,144,255,.3);border-color:#1e90ff;color:#60a5fa; animation:pulse 1.5s infinite; }
.flow-step.pending .fs-circle { background:rgba(30,58,138,.5);border-color:rgba(30,144,255,.2);color:#6b7280; }
.fs-line { width:2px;height:24px;background:rgba(30,144,255,.2);position:absolute;left:15px;top:38px; }
.flow-step.done + .flow-step .fs-line,
.flow-step.active + .flow-step .fs-line { background:rgba(74,222,128,.4); }
.fs-label { font-size:13px;color:#d1d5db; }
.flow-step.done .fs-label { color:#4ade80; }
.flow-step.active .fs-label { color:#60a5fa; font-weight:600; }
.flow-step.pending .fs-label { color:#6b7280; }

/* Switch */
.switch-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.switch-item { display:flex; justify-content:space-between;align-items:center; font-size:13px;color:#e5e7eb; background:rgba(30,144,255,.05);border-radius:6px;padding:8px 12px; }
.sw-track { width:38px;height:22px;border-radius:99px;position:relative;cursor:pointer; }
.sw-track.on { background:#1e90ff; }
.sw-thumb { position:absolute;right:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#fff; }

/* Log */
.prog-row { display:flex; justify-content:space-between; font-size:12px; color:#9ca3af; margin-bottom:6px; }
.blue-t { color:#93c5fd; }
.prog-track { height:6px;background:rgba(30,58,138,.5);border-radius:99px;overflow:hidden; margin-bottom:12px; }
.prog-fill { height:100%;background:linear-gradient(90deg,#1e90ff,#00d4ff);border-radius:99px;box-shadow:0 0 10px rgba(30,144,255,.5); }
.log-lines { font-size:11px;color:#9ca3af; font-family:monospace; line-height:1.8; max-height:120px; overflow-y:auto; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
@media(max-width:1000px){ .grid2-13{grid-template-columns:1fr} }
</style>
