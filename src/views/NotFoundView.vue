<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="not-found-view">
    <div class="container not-found-inner">
      <span class="not-found-frog" aria-hidden="true"><img src="/frog.png" alt=""></span>
      <p class="not-found-code">404</p>
      <h1>这只奶蛙走了</h1>
      <p>你访问的页面不存在。</p>
      <div class="hero-actions">
        <RouterLink class="button button-primary" to="/">回到首页</RouterLink>
        <RouterLink class="button button-ghost" :to="{ name: 'collection' }">浏览典藏</RouterLink>
      </div>
    </div>
  </div>
</template>
