<script setup>
const connectors = [
  { company:'路桥一公司', proto:'MQTT', addr:'mqtt://conn1.shanxiluqiao.cn:1883', status:'online', rate:'12.5 Mbps' },
  { company:'桥梁建设二公司', proto:'WebSocket', addr:'ws://conn2.shanxiluqiao.cn:8080', status:'online', rate:'8.2 Mbps' },
  { company:'隧道工程三公司', proto:'TCP', addr:'tcp://conn3.shanxiluqiao.cn:9001', status:'online', rate:'15.8 Mbps' },
  { company:'基建四公司', proto:'HTTP', addr:'https://conn4.shanxiluqiao.cn/api', status:'offline', rate:'—' },
  { company:'路桥五公司', proto:'MQTT', addr:'mqtt://conn5.shanxiluqiao.cn:1883', status:'online', rate:'6.1 Mbps' },
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>通信连接器管理</h2><p>多协议兼容标准化连接器，视频流/业务报文/识别结果双向传输</p></div>
    <div class="tech-card corner">
      <div class="card-head">
        <h3>🔌 连接器列表</h3>
        <div class="btn-group">
          <button class="tb-btn">+ 新建连接器</button>
          <button class="tb-btn">批量重连</button>
        </div>
      </div>
      <table>
        <thead><tr><th>建设公司</th><th>协议</th><th>连接地址</th><th>状态</th><th>传输速率</th><th>操作</th></tr></thead>
        <tbody>
          <tr v-for="c in connectors" :key="c.company">
            <td class="white">{{ c.company }}</td>
            <td><span class="tag blue">{{ c.proto }}</span></td>
            <td class="mono">{{ c.addr }}</td>
            <td><span :class="['sdot',c.status]"></span> {{ c.status==='online'?'在线':'离线' }}</td>
            <td>{{ c.rate }}</td>
            <td>
              <button class="tb-btn sm" v-if="c.status==='online'">断开</button>
              <button class="tb-btn sm" v-else>重连</button>
              <button class="tb-btn sm">配置</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.tech-card{background:linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95));border:1px solid rgba(30,144,255,.3);border-radius:10px;padding:18px;position:relative;box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05)}
.tech-card h3{margin:0;font-size:14px;color:#fff}
.card-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.btn-group{display:flex;gap:8px}
.tb-btn{font-size:11px;background:rgba(30,144,255,.2);color:#60a5fa;border:1px solid rgba(30,144,255,.3);border-radius:6px;padding:5px 14px;cursor:pointer;transition:.3s}
.tb-btn:hover{background:rgba(30,144,255,.35)}.tb-btn.sm{padding:4px 10px}
table{width:100%;border-collapse:collapse;font-size:13px}
th{text-align:left;color:#9ca3af;font-size:11px;padding-bottom:10px;border-bottom:1px solid rgba(30,144,255,.2)}
td{padding:10px 0;color:#d1d5db;border-bottom:1px solid rgba(30,144,255,.1)}
tr:last-child td{border-bottom:none}.white{color:#e5e7eb;font-weight:500}
.mono{font-family:monospace;font-size:11px;color:#93c5fd}
.tag.blue{background:rgba(96,165,250,.1);color:#60a5fa;padding:3px 8px;border-radius:4px;font-size:11px;font-weight:600}
.sdot{width:7px;height:7px;border-radius:50%;display:inline-block;margin-right:4px}
.sdot.online{background:#4ade80;animation:pulse 2s infinite}.sdot.offline{background:#ef4444}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
.corner::before,.corner::after{content:'';position:absolute;width:12px;height:12px;pointer-events:none}
.corner::before{top:0;left:0;border-top:2px solid #1e90ff;border-left:2px solid #1e90ff}
.corner::after{bottom:0;right:0;border-bottom:2px solid #1e90ff;border-right:2px solid #1e90ff}
.m-header{margin-bottom:22px}.m-header h2{margin:0 0 4px;font-size:17px;color:#fff;display:flex;align-items:center;gap:10px}
.bar{display:inline-block;width:4px;height:20px;background:#1e90ff;border-radius:2px}.m-header p{margin:0;font-size:13px;color:#9ca3af}
</style>
