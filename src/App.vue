<template>
  <div class="home-container">
    <!-- 左侧 Vue 图标 -->
    <div class="vue-logo">
      <svg
        width="100"
        height="100"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2L2 7L12 12L22 7L12 2Z"
          fill="#42b883"
        />
        <path
          d="M2 17L12 22L22 17L12 12L2 17Z"
          fill="#35495e"
        />
      </svg>
    </div>

    <!-- 中间人物插画（这里用占位图，实际可替换为你的插画资源） -->
    

    <!-- 右侧文字内容 -->
    <div class="text-content">
      <h1>You did it!</h1>
      <p>
        You've successfully created a project with Vite + Vue 3 + SSYUI. What's next?
      </p>
      <div class="nav-links">
        <a href="/" class="nav-link">Home</a>
        <span class="separator">|</span>
        <a href="/about" class="nav-link">About</a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 这里可以编写组件的逻辑代码（如果需要）
</script>

<style scoped>
.home-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 40px;
}

.vue-logo svg {
  display: block;
}

.character-illustration img {
  display: block;
}

.text-content {
  max-width: 400px;
}

.text-content h1 {
  color: #42b883;
  font-size: 24px;
  margin-bottom: 10px;
}

.text-content p {
  color: #333;
  font-size: 16px;
  margin-bottom: 20px;
}

.nav-links {
  display: flex;
  align-items: center;
}

.nav-link {
  color: #42b883;
  text-decoration: none;
  margin: 0 10px;
}

.nav-link:hover {
  text-decoration: underline;
}

.separator {
  color: #999;
}
</style>