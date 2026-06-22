<template>
  <section class="page">
    <div class="card">
      <h2>关于这个 Vue Demo</h2>

      <p>
        这个 Demo 用来帮助你理解 Vue 3 项目的基本结构和常用语法。
      </p>

      <h3>本 Demo 涉及的知识点</h3>

      <ul>
        <li><strong>ref：</strong>创建响应式数据</li>
        <li><strong>computed：</strong>根据已有数据计算新结果</li>
        <li><strong>v-model：</strong>实现输入框和数据双向绑定</li>
        <li><strong>v-for：</strong>循环渲染任务列表</li>
        <li><strong>v-if：</strong>根据条件显示内容</li>
        <li><strong>@click：</strong>绑定点击事件</li>
        <li><strong>Vue Router：</strong>实现页面切换</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.page {
  max-width: 800px;
}

.card {
  background: white;
  padding: 28px;
  border-radius: 14px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
}

h2 {
  margin-top: 0;
}

p {
  color: #4b5563;
  line-height: 1.8;
}

li {
  margin: 10px 0;
}
</style>
