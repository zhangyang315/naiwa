<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <span class="footer-frog" aria-hidden="true"><img src="/frog.png" alt=""></span>
        <div>
          <strong>奶蛙Wiki</strong>
          <p>只留下三样东西：名画、表情，和它怎么来的。</p>
        </div>
      </div>

      <nav class="footer-nav" aria-label="页脚导航">
        <RouterLink to="/collection">典藏</RouterLink>
        <RouterLink to="/stickers">表情包</RouterLink>
        <RouterLink to="/history">发展史</RouterLink>
      </nav>
    </div>

    <div class="container footer-bottom">
      <span>© 2026 奶蛙Wiki</span>
      <RouterLink class="footer-about" :to="{ name: 'about' }">关于本站</RouterLink>
    </div>
  </footer>
</template>