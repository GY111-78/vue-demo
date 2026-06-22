<script setup>
import { ref, computed } from 'vue'
const filter = ref('all')
const alerts = [
  { time:'14:32:10', level:'high', cat:'通信', msg:'基建四公司连接器断开，视频流中断', handled:false },
  { time:'14:32:15', level:'high', cat:'AI识别', msg:'路桥一公司·A区检测到禁区闯入', handled:false },
  { time:'14:32:22', level:'mid', cat:'AI识别', msg:'隧道工程三公司·3号基坑安全帽缺失', handled:true },
  { time:'14:32:28', level:'mid', cat:'中台同步', msg:'项目进度数据同步失败，字段格式不匹配', handled:false },
  { time:'14:32:35', level:'low', cat:'通信', msg:'路桥五公司连接器心跳超时（恢复正常）', handled:true },
]
const filtered = computed(() => filter.value==='all' ? alerts : alerts.filter(a=>a.level===filter.value))
const levelTag = { high:'高', mid:'中', low:'低' }
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>系统告警中心</h2><p>通信告警 / AI识别告警 / 中台同步告警，支持标记处理与级别筛选</p></div>
    <div class="filter-bar">
      <button :class="['fbtn',{active:filter==='all'}]" @click="filter='all'">全部</button>
      <button :class="['fbtn',{active:filter==='high'}]" @click="filter='high'">🔴 高</button>
      <button :class="['fbtn',{active:filter==='mid'}]" @click="filter='mid'">🟡 中</button>
      <button :class="['fbtn',{active:filter==='low'}]" @click="filter='low'">🔵 低</button>
    </div>
    <div class="tech-card corner">
      <div class="alert-list">
        <div v-for="a in filtered" :key="a.time" class="alert-item" :class="{handled:a.handled}">
          <span :class="['a-level',a.level]">{{ levelTag[a.level] }}</span>
          <span class="a-cat">{{ a.cat }}</span>
          <span class="a-msg">{{ a.msg }}</span>
          <span class="a-time mono">{{ a.time }}</span>
          <button v-if="!a.handled" class="tb-btn sm">标记处理</button>
          <span v-else class="handled-tag">已处理</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filter-bar{display:flex;gap:6px;margin-bottom:14px}
.fbtn{padding:5px 14px;border:1px solid rgba(30,144,255,.2);border-radius:6px;background:rgba(30,144,255,.05);color:#9ca3af;font-size:12px;cursor:pointer;transition:.2s}
.fbtn.active{background:rgba(30,144,255,.2);color:#60a5fa;border-color:rgba(30,144,255,.5)}
.tech-card{background:linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95));border:1px solid rgba(30,144,255,.3);border-radius:10px;padding:18px;position:relative;box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05)}
.alert-list{display:flex;flex-direction:column;gap:8px}
.alert-item{display:flex;align-items:center;gap:10px;padding:10px;background:rgba(30,144,255,.05);border:1px solid rgba(30,144,255,.1);border-radius:8px;font-size:12px}
.alert-item.handled{opacity:.5}
.a-level{font-weight:700;padding:3px 8px;border-radius:4px;font-size:10px;flex-shrink:0}
.a-level.high{background:rgba(248,113,113,.15);color:#f87171}.a-level.mid{background:rgba(250,204,21,.15);color:#facc15}.a-level.low{background:rgba(96,165,250,.15);color:#60a5fa}
.a-cat{color:#93c5fd;flex-shrink:0}.a-msg{color:#d1d5db;flex:1}.a-time{color:#6b7280;font-size:11px;flex-shrink:0}
.tb-btn.sm{padding:4px 8px;font-size:10px;background:rgba(74,222,128,.15);color:#4ade80;border:1px solid rgba(74,222,128,.3);border-radius:4px;cursor:pointer}
.handled-tag{color:#6b7280;font-size:10px}
.mono{font-family:monospace;font-size:11px}
.corner::before,.corner::after{content:'';position:absolute;width:12px;height:12px;pointer-events:none}
.corner::before{top:0;left:0;border-top:2px solid #1e90ff;border-left:2px solid #1e90ff}
.corner::after{bottom:0;right:0;border-bottom:2px solid #1e90ff;border-right:2px solid #1e90ff}
.m-header{margin-bottom:22px}.m-header h2{margin:0 0 4px;font-size:17px;color:#fff;display:flex;align-items:center;gap:10px}
.bar{display:inline-block;width:4px;height:20px;background:#1e90ff;border-radius:2px}.m-header p{margin:0;font-size:13px;color:#9ca3af}
</style>
