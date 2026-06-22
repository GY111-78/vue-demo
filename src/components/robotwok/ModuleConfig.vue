<script setup>
const configs = [
  { section:'节点基础信息', items:[{l:'节点编号',v:'ROBOT-NODE-001'},{l:'所属集团',v:'山西路桥集团'},{l:'部署位置',v:'集团数据中心'},{l:'版本',v:'v2.1.3'}] },
  { section:'AI推理硬件', items:[{l:'GPU型号',v:'NVIDIA A100 × 2'},{l:'显存',v:'80GB'},{l:'推理框架',v:'TensorRT + ONNX'},{l:'最大并发路数',v:'32'}] },
  { section:'通信全局参数', items:[{l:'默认协议',v:'MQTT / WebSocket'},{l:'心跳周期',v:'30 秒'},{l:'上行带宽限制',v:'500 Mbps'},{l:'鉴权方式',v:'Token + HMAC'}] },
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>系统参数配置</h2><p>节点基础信息、AI推理硬件资源分配、通信参数、账号权限管理</p></div>
    <div class="grid3">
      <div v-for="c in configs" :key="c.section" class="tech-card corner">
        <h3>{{ c.section }}</h3>
        <div class="cfg-list">
          <div v-for="it in c.items" :key="it.l" class="cfg-row">
            <span>{{ it.l }}</span><span :class="{mono:it.l.includes('编号')||it.l.includes('版本')}">{{ it.v }}</span>
          </div>
        </div>
        <button class="act-btn">编辑配置</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.tech-card{background:linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95));border:1px solid rgba(30,144,255,.3);border-radius:10px;padding:18px;position:relative;box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05)}
.tech-card h3{margin:0 0 12px;font-size:14px;color:#fff}
.cfg-list{display:flex;flex-direction:column;margin-bottom:12px}
.cfg-row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(30,144,255,.1);font-size:12px}
.cfg-row span:first-child{color:#9ca3af}.cfg-row span:last-child{color:#e5e7eb}
.mono{font-family:monospace;font-size:11px;color:#93c5fd}
.act-btn{padding:7px 14px;border:1px solid rgba(30,144,255,.3);border-radius:6px;background:rgba(30,144,255,.15);color:#60a5fa;font-size:12px;cursor:pointer;transition:.3s;width:100%}
.act-btn:hover{background:rgba(30,144,255,.3)}
.corner::before,.corner::after{content:'';position:absolute;width:12px;height:12px;pointer-events:none}
.corner::before{top:0;left:0;border-top:2px solid #1e90ff;border-left:2px solid #1e90ff}
.corner::after{bottom:0;right:0;border-bottom:2px solid #1e90ff;border-right:2px solid #1e90ff}
.m-header{margin-bottom:22px}.m-header h2{margin:0 0 4px;font-size:17px;color:#fff;display:flex;align-items:center;gap:10px}
.bar{display:inline-block;width:4px;height:20px;background:#1e90ff;border-radius:2px}.m-header p{margin:0;font-size:13px;color:#9ca3af}
@media(max-width:1000px){.grid3{grid-template-columns:1fr}}
</style>
