<script setup>
const certs = [
  { label: '设备身份证书', num: '已签发', sub: '● 有效期至 2027-06-18', cls: 'green' },
  { label: '信任节点数', num: '12', sub: '个已认证连接器' },
  { label: '内部用户', num: '48', sub: '个授权账号' },
  { label: '今日认证次数', num: '1,286', sub: '成功率 99.9%', cls: 'green' },
]
const certDetail = [
  ['证书主题 (CN)', 'sxlq-conn-001.shanxiluqiao.cn', 'blue-mono'],
  ['颁发机构', '交通行业可信数据空间 CA'],
  ['证书序列号', '7F:2A:9B:4C:8E:1D:3F:6A', 'blue-mono'],
  ['签名算法', 'SM2-with-SM3（国密）'],
  ['有效期', '2025-06-18 至 2027-06-18', 'green'],
  ['证书状态', '有效且可信', 'green-dot'],
]
const peers = [
  { name:'交通厅数据节点', id:'jtt-conn-001', letter:'交', cls:'green', status:'已互信', scls:'green' },
  { name:'省交通集团节点', id:'sxjt-conn-002', letter:'省', cls:'blue', status:'已互信', scls:'green' },
  { name:'交通银行山西分行', id:'comm-conn-005', letter:'银', cls:'purple', status:'已互信', scls:'green' },
  { name:'省物流平台节点', id:'sxwl-conn-003', letter:'物', cls:'yellow', status:'已互信', scls:'green' },
  { name:'省建科院节点', id:'sjk-conn-008', letter:'建', cls:'cyan', status:'待确认', scls:'yellow' },
]
</script>

<template>
  <div class="module">
    <div class="m-header">
      <h2><span class="bar"></span>身份可信管理模块</h2>
      <p>连接器设备身份认证与跨主体信任核验，确保接入节点真实可信</p>
    </div>

    <!-- 4 指标卡片 -->
    <div class="grid4">
      <div v-for="c in certs" :key="c.label" class="data-card corner">
        <span class="dc-label">{{ c.label }}</span>
        <span class="dc-num" :class="c.cls">{{ c.num }}</span>
        <span class="dc-sub" :class="c.cls">{{ c.sub }}</span>
      </div>
    </div>

    <!-- 左右两栏 -->
    <div class="grid2">
      <!-- 证书详情 -->
      <div class="tech-card corner">
        <h3>🔒 连接器数字证书详情</h3>
        <div class="detail-list">
          <div v-for="(d,i) in certDetail" :key="i" class="dl-row" :class="{last:i===certDetail.length-1}">
            <span class="dl-label">{{ d[0] }}</span>
            <span :class="['dl-val', d[2]||'']">
              <span v-if="d[2]==='green-dot'" class="dot-pulse on"></span>
              {{ d[1] }}
            </span>
          </div>
        </div>
      </div>

      <!-- 对端节点 -->
      <div class="tech-card corner">
        <h3>👥 已认证对端节点</h3>
        <div class="peer-list">
          <div v-for="p in peers" :key="p.id" class="peer-item">
            <div class="peer-left">
              <div :class="['avatar', p.cls]">{{ p.letter }}</div>
              <div>
                <div class="peer-name">{{ p.name }}</div>
                <div class="peer-id">{{ p.id }}</div>
              </div>
            </div>
            <span :class="['tag', p.scls]">{{ p.status }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; margin-bottom: 20px; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.data-card { background: linear-gradient(145deg,rgba(20,45,75,.8),rgba(15,30,55,.9)); border:1px solid rgba(30,144,255,.2); border-radius:10px; padding:16px; position:relative; transition:.3s; display:flex; flex-direction:column; gap:4px; }
.data-card:hover { border-color:rgba(30,144,255,.5); box-shadow:0 0 20px rgba(30,144,255,.15); }
.dc-label { font-size:11px; color:#9ca3af; }
.dc-num { font-size:22px; font-weight:700; color:#60a5fa; text-shadow:0 0 10px rgba(96,165,250,.5); }
.dc-num.green { color:#4ade80; text-shadow:0 0 8px rgba(74,222,128,.4); }
.dc-sub { font-size:11px; color:#6b7280; }
.dc-sub.green { color:#4ade80; }
.tech-card { background: linear-gradient(145deg,rgba(15,35,60,.9),rgba(10,25,45,.95)); border:1px solid rgba(30,144,255,.3); border-radius:10px; padding:18px; position:relative; box-shadow:0 0 20px rgba(30,144,255,.1),inset 0 0 20px rgba(30,144,255,.05); }
.tech-card h3 { margin:0 0 14px; font-size:14px; color:#fff; display:flex; align-items:center; gap:8px; }
.detail-list { display:flex; flex-direction:column; }
.dl-row { display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid rgba(30,144,255,.1); }
.dl-row.last { border-bottom:none; }
.dl-label { font-size:13px; color:#9ca3af; }
.dl-val { font-size:13px; color:#e5e7eb; }
.dl-val.blue-mono { color:#93c5fd; font-family:monospace; font-size:11px; }
.dl-val.green { color:#4ade80; }
.dl-val.green-dot { color:#4ade80; display:flex; align-items:center; gap:6px; }
.dot-pulse { width:7px;height:7px;border-radius:50%;flex-shrink:0; }
.dot-pulse.on { background:#4ade80; animation:pulse 2s infinite; }
@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
.peer-list { max-height:260px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; }
.peer-item { background:rgba(30,144,255,.05); border:1px solid rgba(30,144,255,.2); border-radius:8px; padding:12px; display:flex; justify-content:space-between; align-items:center; }
.peer-left { display:flex; align-items:center; gap:10px; }
.avatar { width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0; }
.avatar.green { background:rgba(74,222,128,.2); color:#4ade80; }
.avatar.blue { background:rgba(96,165,250,.2); color:#60a5fa; }
.avatar.purple { background:rgba(192,132,252,.2); color:#c084fc; }
.avatar.yellow { background:rgba(250,204,21,.2); color:#facc15; }
.avatar.cyan { background:rgba(34,211,238,.2); color:#22d3ee; }
.peer-name { font-size:13px; color:#e5e7eb; }
.peer-id { font-size:11px; color:#6b7280; }
.tag { padding:3px 8px;border-radius:4px;font-size:11px;font-weight:600; }
.tag.green { background:rgba(74,222,128,.1); color:#4ade80; }
.tag.yellow { background:rgba(250,204,21,.1); color:#facc15; }

/* corner decoration */
.corner::before,.corner::after { content:''; position:absolute; width:12px;height:12px; pointer-events:none; }
.corner::before { top:0;left:0; border-top:2px solid #1e90ff; border-left:2px solid #1e90ff; }
.corner::after { bottom:0;right:0; border-bottom:2px solid #1e90ff; border-right:2px solid #1e90ff; }

.m-header { margin-bottom:22px; }
.m-header h2 { margin:0 0 4px; font-size:17px; color:#fff; display:flex; align-items:center; gap:10px; }
.bar { display:inline-block; width:4px;height:20px; background:#1e90ff; border-radius:2px; }
.m-header p { margin:0; font-size:13px; color:#9ca3af; }

@media(max-width:1100px){ .grid4{grid-template-columns:repeat(2,1fr)} .grid2{grid-template-columns:1fr} }
</style>
