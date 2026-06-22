<script setup>
const config = { addr:'https://data-platform.shanxiluqiao.cn/api', key:'sk-****a1b2', cycle:'每 5 分钟' }
const tasks = [
  { name:'机器人设备台账', type:'全量', time:'2026-06-21 08:00', count:'1,280', status:'success' },
  { name:'运维记录同步', type:'增量', time:'2026-06-21 08:05', count:'356', status:'success' },
  { name:'项目进度数据', type:'增量', time:'2026-06-21 08:10', count:'89', status:'fail' },
  { name:'算法模型库', type:'全量', time:'2026-06-21 07:00', count:'24', status:'success' },
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>数据中台对接管理</h2><p>主动拉取 + 被动推送，双向流通设备数据、业务数据、算法模型资源</p></div>
    <div class="grid2">
      <div class="tech-card corner">
        <h3>⚙️ 对接配置</h3>
        <div class="cfg-list">
          <div class="cfg-row"><span>中台地址</span><span class="mono">{{ config.addr }}</span></div>
          <div class="cfg-row"><span>接口密钥</span><span class="mono">{{ config.key }}</span></div>
          <div class="cfg-row"><span>同步周期</span><span>{{ config.cycle }}</span></div>
        </div>
        <div class="btn-row"><button class="act-btn">🔄 手动触发同步</button><button class="act-btn">🗑 清空本地缓存</button></div>
      </div>
      <div class="tech-card corner">
        <h3>📋 同步任务列表</h3>
        <table>
          <thead><tr><th>任务名称</th><th>类型</th><th>时间</th><th>条数</th><th>状态</th></tr></thead>
          <tbody>
            <tr v-for="t in tasks" :key="t.name">
              <td class="white">{{ t.name }}</td><td>{{ t.type }}</td><td>{{ t.time }}</td><td>{{ t.count }}</td>
              <td><span :class="['stag',t.status]">{{ t.status==='success'?'成功':'失败' }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.tech-card{background:linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95));border:1px solid rgba(30,144,255,.3);border-radius:10px;padding:18px;position:relative;box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05)}
.tech-card h3{margin:0 0 14px;font-size:14px;color:#fff}
.cfg-list{display:flex;flex-direction:column;gap:0;margin-bottom:14px}
.cfg-row{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid rgba(30,144,255,.1);font-size:13px}
.cfg-row span:first-child{color:#9ca3af}.cfg-row span:last-child{color:#e5e7eb}
.mono{font-family:monospace;font-size:11px;color:#93c5fd}
.btn-row{display:flex;gap:8px}
.act-btn{padding:7px 14px;border:1px solid rgba(30,144,255,.3);border-radius:6px;background:rgba(30,144,255,.15);color:#60a5fa;font-size:12px;cursor:pointer;transition:.3s}
.act-btn:hover{background:rgba(30,144,255,.3)}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;color:#9ca3af;font-size:11px;padding-bottom:10px;border-bottom:1px solid rgba(30,144,255,.2)}
td{padding:10px 0;color:#d1d5db;border-bottom:1px solid rgba(30,144,255,.1)}
tr:last-child td{border-bottom:none}.white{color:#e5e7eb;font-weight:500}
.stag{padding:4px 10px;border-radius:4px;font-size:11px;font-weight:600}
.stag.success{background:rgba(74,222,128,.15);color:#4ade80}.stag.fail{background:rgba(248,113,113,.15);color:#f87171}
.corner::before,.corner::after{content:'';position:absolute;width:12px;height:12px;pointer-events:none}
.corner::before{top:0;left:0;border-top:2px solid #1e90ff;border-left:2px solid #1e90ff}
.corner::after{bottom:0;right:0;border-bottom:2px solid #1e90ff;border-right:2px solid #1e90ff}
.m-header{margin-bottom:22px}.m-header h2{margin:0 0 4px;font-size:17px;color:#fff;display:flex;align-items:center;gap:10px}
.bar{display:inline-block;width:4px;height:20px;background:#1e90ff;border-radius:2px}.m-header p{margin:0;font-size:13px;color:#9ca3af}
@media(max-width:1000px){.grid2{grid-template-columns:1fr}}
</style>
