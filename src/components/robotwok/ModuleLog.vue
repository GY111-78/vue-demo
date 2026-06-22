<script setup>
import { ref, computed } from 'vue'
const tab = ref('up')
const upLogs = [
  { time:'14:32:10', company:'路桥一公司', type:'视频流', size:'256MB', status:'success' },
  { time:'14:32:12', company:'桥梁建设二公司', type:'业务数据', size:'12KB', status:'success' },
  { time:'14:32:15', company:'隧道工程三公司', type:'设备上报', size:'48KB', status:'fail' },
  { time:'14:32:18', company:'路桥五公司', type:'视频流', size:'180MB', status:'success' },
]
const downLogs = [
  { time:'14:32:20', company:'路桥一公司', type:'AI识别报告', size:'8KB', status:'success' },
  { time:'14:32:22', company:'隧道工程三公司', type:'告警信息', size:'4KB', status:'success' },
  { time:'14:32:25', company:'桥梁建设二公司', type:'中台下发表单', size:'24KB', status:'success' },
]
const currentLogs = computed(() => tab.value === 'up' ? upLogs : downLogs)
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>数据交互日志查询</h2><p>上行/下行全量日志记录，支持按公司、时间、关键字筛选</p></div>
    <div class="tech-card corner">
      <div class="tab-bar">
        <button :class="['tab-btn',{active:tab==='up'}]" @click="tab='up'">📤 上行日志（建设公司→节点）</button>
        <button :class="['tab-btn',{active:tab==='down'}]" @click="tab='down'">📥 下行日志（节点→建设公司）</button>
      </div>
      <table>
        <thead><tr><th>时间</th><th>建设公司</th><th>数据类型</th><th>大小</th><th>状态</th></tr></thead>
        <tbody>
          <tr v-for="l in currentLogs" :key="l.time">
            <td class="mono">{{ l.time }}</td><td class="white">{{ l.company }}</td><td>{{ l.type }}</td><td>{{ l.size }}</td>
            <td><span :class="['stag',l.status]">{{ l.status==='success'?'成功':'失败' }}</span></td>
          </tr>
        </tbody>
      </table>
      <div class="btn-row" style="margin-top:12px"><button class="act-btn">📥 批量导出 Excel</button></div>
    </div>
  </div>
</template>

<style scoped>
.tech-card{background:linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95));border:1px solid rgba(30,144,255,.3);border-radius:10px;padding:18px;position:relative;box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05)}
.tab-bar{display:flex;gap:0;margin-bottom:14px}
.tab-btn{padding:7px 16px;border:1px solid rgba(30,144,255,.2);background:rgba(30,144,255,.05);color:#9ca3af;font-size:12px;cursor:pointer;transition:.2s}
.tab-btn:first-child{border-radius:6px 0 0 6px}.tab-btn:last-child{border-radius:0 6px 6px 0}
.tab-btn.active{background:rgba(30,144,255,.2);color:#60a5fa;border-color:rgba(30,144,255,.5)}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;color:#9ca3af;font-size:11px;padding-bottom:10px;border-bottom:1px solid rgba(30,144,255,.2)}
td{padding:10px 0;color:#d1d5db;border-bottom:1px solid rgba(30,144,255,.1)}
tr:last-child td{border-bottom:none}.white{color:#e5e7eb;font-weight:500}
.mono{font-family:monospace;font-size:11px;color:#93c5fd}
.stag{padding:4px 10px;border-radius:4px;font-size:11px;font-weight:600}
.stag.success{background:rgba(74,222,128,.15);color:#4ade80}.stag.fail{background:rgba(248,113,113,.15);color:#f87171}
.act-btn{padding:7px 14px;border:1px solid rgba(30,144,255,.3);border-radius:6px;background:rgba(30,144,255,.15);color:#60a5fa;font-size:12px;cursor:pointer;transition:.3s}
.act-btn:hover{background:rgba(30,144,255,.3)}
.btn-row{display:flex;gap:8px}
.corner::before,.corner::after{content:'';position:absolute;width:12px;height:12px;pointer-events:none}
.corner::before{top:0;left:0;border-top:2px solid #1e90ff;border-left:2px solid #1e90ff}
.corner::after{bottom:0;right:0;border-bottom:2px solid #1e90ff;border-right:2px solid #1e90ff}
.m-header{margin-bottom:22px}.m-header h2{margin:0 0 4px;font-size:17px;color:#fff;display:flex;align-items:center;gap:10px}
.bar{display:inline-block;width:4px;height:20px;background:#1e90ff;border-radius:2px}.m-header p{margin:0;font-size:13px;color:#9ca3af}
</style>
