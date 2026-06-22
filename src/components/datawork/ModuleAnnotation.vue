<script setup>
const objects = [
  { name:'人员', count:45, cls:'blue' },
  { name:'安全帽', count:32, cls:'yellow' },
  { name:'反光衣', count:18, cls:'green' },
  { name:'车辆', count:12, cls:'purple' },
  { name:'危险区域', count:8, cls:'red' },
  { name:'高空作业', count:7, cls:'orange' },
  { name:'违规行为', count:6, cls:'red' },
]
const tools = ['矩形框', '多边形', '关键点', '自动标注', 'AI辅助']
</script>

<template>
  <div class="module">
    <div class="m-header">
      <h2><span class="bar"></span>数据标注中心</h2>
      <p>对视频 / 图片进行 AI 标注</p>
    </div>

    <div class="grid2-13">
      <!-- 左侧：模拟视频画布 -->
      <div class="tech-card corner">
        <h3>🎬 标注画布</h3>
        <div class="canvas-mock">
          <div class="canvas-bg">
            <span class="canvas-icon">🏗️</span>
            <p class="canvas-hint">施工现场监控画面</p>
            <!-- 模拟标注框 -->
            <div class="bbox" style="top:20%;left:15%;width:20%;height:25%"><span>人员</span></div>
            <div class="bbox" style="top:15%;left:40%;width:22%;height:28%"><span>安全帽</span></div>
            <div class="bbox" style="top:50%;left:30%;width:18%;height:20%"><span>车辆</span></div>
            <div class="bbox" style="top:30%;left:65%;width:15%;height:20%"><span>反光衣</span></div>
          </div>
        </div>
        <div class="tool-bar">
          <button v-for="t in tools" :key="t" class="tool-btn">{{ t }}</button>
        </div>
      </div>

      <!-- 右侧：标注信息 -->
      <div>
        <div class="tech-card corner" style="margin-bottom:16px">
          <h3>🏷️ 标注对象</h3>
          <div class="obj-list">
            <div v-for="o in objects" :key="o.name" class="obj-item">
              <span :class="['obj-dot', o.cls]"></span>
              <span class="obj-name">{{ o.name }}</span>
              <span class="obj-count">{{ o.count }}</span>
            </div>
          </div>
        </div>

        <div class="tech-card corner">
          <h3>📊 标注统计</h3>
          <div class="stat-grid">
            <div class="st-item"><span class="st-num">128</span><span class="st-lbl">标注框</span></div>
            <div class="st-item"><span class="st-num">26</span><span class="st-lbl">目标数</span></div>
            <div class="st-item"><span class="st-num">93%</span><span class="st-lbl">完成率</span></div>
          </div>
          <div class="prog-row"><span>整体进度</span><span class="blue-t">93%</span></div>
          <div class="prog-track"><div class="prog-fill" style="width:93%"></div></div>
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

/* Canvas */
.canvas-mock { margin-bottom:14px; }
.canvas-bg { background:linear-gradient(135deg,#1a2a3a,#0f1f30); border-radius:8px; height:260px; position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center; }
.canvas-icon { font-size:64px; opacity:.3; }
.canvas-hint { position:absolute; bottom:10px;left:50%;transform:translateX(-50%); font-size:11px;color:#6b7280; margin:0; }
.bbox { position:absolute; border:2px solid #1e90ff; border-radius:2px; background:rgba(30,144,255,.1); display:flex; align-items:flex-start; }
.bbox span { font-size:9px;color:#60a5fa; background:rgba(0,0,0,.7); padding:2px 6px;border-radius:2px;white-space:nowrap; }
.tool-bar { display:flex; gap:6px; flex-wrap:wrap; }
.tool-btn { padding:6px 12px; border:1px solid rgba(30,144,255,.3); border-radius:6px; background:rgba(30,144,255,.1); color:#93c5fd; font-size:11px; cursor:pointer; transition:.2s; }
.tool-btn:hover { background:rgba(30,144,255,.25); }

/* Objects */
.obj-list { display:flex; flex-direction:column; gap:6px; }
.obj-item { display:flex; align-items:center; gap:8px; font-size:13px; padding:6px 0; border-bottom:1px solid rgba(30,144,255,.1); }
.obj-dot { width:8px;height:8px;border-radius:2px;flex-shrink:0; }
.obj-dot.blue{background:#60a5fa}.obj-dot.yellow{background:#facc15}.obj-dot.green{background:#4ade80}
.obj-dot.purple{background:#c084fc}.obj-dot.red{background:#f87171}.obj-dot.orange{background:#fb923c}
.obj-name { flex:1;color:#e5e7eb; } .obj-count { color:#93c5fd;font-weight:600; }

/* Stats */
.stat-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin-bottom:14px; }
.st-item { background:rgba(30,144,255,.05);border:1px solid rgba(30,144,255,.1);border-radius:8px;padding:12px;text-align:center;display:flex;flex-direction:column;gap:2px; }
.st-num { font-size:20px;font-weight:700;color:#60a5fa;text-shadow:0 0 8px rgba(96,165,250,.4); }
.st-lbl { font-size:10px;color:#9ca3af; }
.prog-row { display:flex; justify-content:space-between; font-size:12px; color:#9ca3af; margin-bottom:6px; }
.blue-t { color:#93c5fd; }
.prog-track { height:6px;background:rgba(30,58,138,.5);border-radius:99px;overflow:hidden; }
.prog-fill { height:100%;background:linear-gradient(90deg,#1e90ff,#00d4ff);border-radius:99px;box-shadow:0 0 10px rgba(30,144,255,.5); }
@media(max-width:1000px){ .grid2-13{grid-template-columns:1fr} .bbox span{font-size:7px} }
</style>
