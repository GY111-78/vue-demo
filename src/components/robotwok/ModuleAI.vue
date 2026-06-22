<script setup>
const videos = [
  { company:'路桥一公司', channel:'CAM-01', fps:25, alerts:2 },
  { company:'桥梁建设二公司', channel:'CAM-03', fps:30, alerts:0 },
  { company:'隧道工程三公司', channel:'CAM-07', fps:24, alerts:1 },
  { company:'基建四公司', channel:'CAM-12', fps:20, alerts:0 },
]
const models = ['工地安全识别','设备故障视觉检测','人员着装合规检测','区域入侵检测']
const results = [
  { time:'14:32:15', type:'安全帽缺失', risk:'中', site:'路桥一公司·1号塔吊', frame:'frame_001.jpg' },
  { time:'14:32:18', type:'反光衣未穿', risk:'中', site:'隧道工程三公司·3号基坑', frame:'frame_002.jpg' },
  { time:'14:32:22', type:'禁区闯入', risk:'高', site:'路桥一公司·A区围挡', frame:'frame_003.jpg' },
  { time:'14:32:28', type:'设备异常运转', risk:'低', site:'桥梁建设二公司·B区设备', frame:'frame_004.jpg' },
]
</script>

<template>
  <div class="module">
    <div class="m-header"><h2><span class="bar"></span>AI图像智能识别中心</h2><p>多场景工业识别算法，实时解析监控视频流，自动输出分析结果并原路回传</p></div>

    <!-- 视频监控大屏 -->
    <div class="video-grid">
      <div v-for="v in videos" :key="v.channel" class="video-cell">
        <div class="vc-header">
          <span class="vc-name">{{ v.company }} · {{ v.channel }}</span>
          <span class="vc-fps">{{ v.fps }} FPS</span>
          <span v-if="v.alerts" class="vc-alert">{{ v.alerts }} 告警</span>
        </div>
        <div class="vc-canvas">
          <div class="vc-placeholder">
            <span>🎬</span>
            <p>实时监控画面</p>
          </div>
          <!-- 模拟AI标注框 -->
          <div class="ai-box" style="top:15%;left:10%;width:25%;height:30%;border-color:#4ade80"><span>安全帽 ✓</span></div>
          <div class="ai-box" style="top:40%;left:35%;width:30%;height:25%;border-color:#facc15"><span>人员</span></div>
          <div v-if="v.alerts" class="ai-box alert" style="top:25%;left:55%;width:20%;height:28%;border-color:#f87171"><span>⚠ 违规</span></div>
        </div>
      </div>
    </div>

    <!-- 配置 + 结果面板 -->
    <div class="grid2">
      <div class="tech-card corner">
        <h3>🧠 识别算法配置</h3>
        <div class="model-list">
          <div v-for="m in models" :key="m" class="model-item" :class="{active:m==='工地安全识别'}">{{ m }}</div>
        </div>
        <div class="param-list">
          <div class="param-row"><span>采样帧率</span><span>5 FPS</span></div>
          <div class="param-row"><span>告警阈值</span><span class="yellow">0.75</span></div>
          <div class="param-row"><span>截图留存</span><span class="green">开启</span></div>
          <div class="param-row"><span>视频缓存</span><span>30 分钟</span></div>
        </div>
        <div class="btn-row"><button class="act-btn">应用配置</button><button class="act-btn">重启引擎</button></div>
      </div>
      <div class="tech-card corner">
        <h3>📊 识别结果</h3>
        <div class="result-list">
          <div v-for="r in results" :key="r.time" class="result-item">
            <div class="r-top">
              <span class="r-time">{{ r.time }}</span>
              <span :class="['r-risk',r.risk==='高'?'high':r.risk==='中'?'mid':'low']">{{ r.risk }}风险</span>
              <span class="r-type">{{ r.type }}</span>
            </div>
            <div class="r-bottom">
              <span class="r-site">{{ r.site }}</span>
              <span class="r-frame">📸 {{ r.frame }}</span>
              <button class="tb-btn sm">查看</button>
              <button class="tb-btn sm">下发</button>
            </div>
          </div>
        </div>
        <div class="btn-row" style="margin-top:12px"><button class="act-btn primary">📤 批量下发结果</button><button class="act-btn">📥 同步归档</button></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:18px}
.tech-card{background:linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95));border:1px solid rgba(30,144,255,.3);border-radius:10px;padding:18px;position:relative;box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05)}
.tech-card h3{margin:0 0 14px;font-size:14px;color:#fff}
.corner::before,.corner::after{content:'';position:absolute;width:12px;height:12px;pointer-events:none}
.corner::before{top:0;left:0;border-top:2px solid #1e90ff;border-left:2px solid #1e90ff}
.corner::after{bottom:0;right:0;border-bottom:2px solid #1e90ff;border-right:2px solid #1e90ff}
.m-header{margin-bottom:16px}.m-header h2{margin:0 0 4px;font-size:17px;color:#fff;display:flex;align-items:center;gap:10px}
.bar{display:inline-block;width:4px;height:20px;background:#1e90ff;border-radius:2px}.m-header p{margin:0;font-size:13px;color:#9ca3af}

/* 视频网格 */
.video-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.video-cell{background:#0a1628;border:1px solid rgba(30,144,255,.2);border-radius:8px;overflow:hidden}
.vc-header{display:flex;align-items:center;gap:8px;padding:6px 10px;background:rgba(30,58,138,.3);font-size:10px}
.vc-name{color:#d1d5db;flex:1}.vc-fps{color:#93c5fd}.vc-alert{color:#f87171;font-weight:600}
.vc-canvas{height:140px;position:relative;background:linear-gradient(135deg,#1a2a3a,#0f1f30);display:flex;align-items:center;justify-content:center}
.vc-placeholder{text-align:center;opacity:.4}.vc-placeholder span{font-size:36px;display:block}.vc-placeholder p{font-size:10px;color:#9ca3af;margin:4px 0 0}
.ai-box{position:absolute;border:2px solid;border-radius:2px;background:rgba(30,144,255,.08)}
.ai-box span{font-size:8px;color:#fff;background:rgba(0,0,0,.7);padding:1px 4px;border-radius:2px;white-space:nowrap;position:absolute;top:-14px;left:0}
.ai-box.alert{animation:alertBlink 1s infinite}
@keyframes alertBlink{0%,100%{border-color:#f87171}50%{border-color:transparent}}

/* 模型 */
.model-list{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
.model-item{padding:6px 12px;border:1px solid rgba(30,144,255,.2);border-radius:6px;font-size:11px;color:#9ca3af;cursor:pointer;transition:.2s}
.model-item:hover{border-color:rgba(30,144,255,.5);color:#93c5fd}
.model-item.active{background:rgba(30,144,255,.2);border-color:#1e90ff;color:#60a5fa}

.param-list{display:flex;flex-direction:column;gap:0;margin-bottom:12px}
.param-row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(30,144,255,.1);font-size:12px;color:#d1d5db}
.param-row span:first-child{color:#9ca3af}.yellow{color:#facc15}.green{color:#4ade80}
.btn-row{display:flex;gap:8px;flex-wrap:wrap}
.act-btn{padding:7px 14px;border:1px solid rgba(30,144,255,.3);border-radius:6px;background:rgba(30,144,255,.15);color:#60a5fa;font-size:12px;cursor:pointer;transition:.3s}
.act-btn:hover{background:rgba(30,144,255,.3)}.act-btn.primary{background:rgba(30,144,255,.3)}
.tb-btn.sm{padding:4px 8px;font-size:10px;background:rgba(30,144,255,.15);color:#60a5fa;border:1px solid rgba(30,144,255,.2);border-radius:4px;cursor:pointer}

/* 结果 */
.result-list{display:flex;flex-direction:column;gap:8px}
.result-item{background:rgba(30,144,255,.05);border:1px solid rgba(30,144,255,.1);border-radius:8px;padding:10px}
.r-top{display:flex;gap:8px;align-items:center;margin-bottom:6px;font-size:11px}
.r-time{color:#6b7280;font-family:monospace}.r-risk{font-weight:600;padding:2px 6px;border-radius:3px;font-size:10px}
.r-risk.high{background:rgba(248,113,113,.15);color:#f87171}.r-risk.mid{background:rgba(250,204,21,.15);color:#facc15}.r-risk.low{background:rgba(96,165,250,.15);color:#60a5fa}
.r-type{color:#e5e7eb;font-weight:500}
.r-bottom{display:flex;gap:6px;align-items:center;font-size:11px}
.r-site{color:#9ca3af;flex:1}.r-frame{color:#93c5fd;font-family:monospace;font-size:10px}
@media(max-width:1000px){.video-grid{grid-template-columns:repeat(2,1fr)}.grid2{grid-template-columns:1fr}}
</style>
