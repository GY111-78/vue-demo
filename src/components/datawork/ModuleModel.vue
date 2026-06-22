<script setup>
const goToTraining = () => alert('即将进入模型训练中心\n（演示跳转）')
</script>

<template>
  <div class="module">
    <div class="m-header">
      <h2><span class="bar"></span>模型状态中心</h2>
      <p>模型训练状态预览（轻量展示）</p>
    </div>

    <div class="model-grid">
      <!-- 当前模型卡片 -->
      <div class="tech-card corner">
        <h3>🧠 当前模型</h3>
        <div class="model-icon-box">
          <span class="mi-icon">🧠</span>
          <div>
            <div class="mi-name">construction-safety-v1.0</div>
            <div class="mi-ver">版本 v1.0 · 基于 YOLOv8</div>
          </div>
        </div>
        <div class="detail-list">
          <div class="dl-row"><span>模型状态</span><span class="tag yellow">待训练</span></div>
          <div class="dl-row"><span>数据集</span><span class="green">已准备</span></div>
          <div class="dl-row"><span>训练节点</span><span>B 企业 GPU 集群</span></div>
          <div class="dl-row"><span>同步状态</span><span class="green">● 已连接 B 节点</span></div>
          <div class="dl-row"><span>最后更新</span><span>2026-06-21 09:00</span></div>
        </div>
      </div>

      <!-- 跳转 -->
      <div class="tech-card corner">
        <h3>⚡ 快捷操作</h3>
        <div class="jump-box">
          <span class="jump-icon">🚀</span>
          <p class="jump-text">数据集已准备完毕，可启动模型训练</p>
          <button class="jump-btn" @click="goToTraining">👉 进入模型训练中心</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.model-grid { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0 0 14px; font-size:14px; color:#fff; }
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }
.m-header { margin-bottom:22px; } .m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; } .m-header p { margin:0; font-size:13px; color:#9ca3af; }

.model-icon-box { display:flex; align-items:center; gap:14px; margin-bottom:16px; background:rgba(30,144,255,.05);border:1px solid rgba(30,144,255,.2);border-radius:10px;padding:14px; }
.mi-icon { font-size:40px; } .mi-name { font-size:15px;color:#fff;font-weight:700; }
.mi-ver { font-size:11px;color:#9ca3af;margin-top:2px; }

.detail-list { display:flex; flex-direction:column; }
.dl-row { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid rgba(30,144,255,.1); font-size:13px; color:#d1d5db; }
.dl-row:last-child { border-bottom:none; }
.tag.yellow { background:rgba(250,204,21,.15);color:#facc15;padding:3px 10px;border-radius:4px;font-size:11px;font-weight:600; }
.green { color:#4ade80; }

.jump-box { text-align:center; padding:20px; }
.jump-icon { font-size:56px;display:block;margin-bottom:14px; }
.jump-text { font-size:14px;color:#d1d5db;margin:0 0 18px; }
.jump-btn { padding:12px 28px; border:none; border-radius:8px; background:linear-gradient(135deg,#1e90ff,#1d4ed8); color:#fff; font-size:14px;font-weight:600; cursor:pointer; transition:.3s; }
.jump-btn:hover { box-shadow:0 0 20px rgba(30,144,255,.4);transform:translateY(-1px); }
@media(max-width:1000px){ .model-grid{grid-template-columns:1fr} }
</style>
