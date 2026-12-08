<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import HeaderCrawler from '@/components/layout/HeaderCrawler.vue'

const route = useRoute()
const menuOpen = ref(false)

const navItems = [
  { label: '首页', to: '/' },
  { label: '奶蛙典藏', to: '/collection' },
  { label: '表情包专区', to: '/stickers' },
  { label: '奶蛙发展史', to: '/history' },
]

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand" aria-label="返回奶蛙Wiki首页">
        <span class="brand-mark" aria-hidden="true"><img src="/frog.png" alt=""></span>
        <span class="brand-copy">
          <strong>奶蛙<span>Wiki</span></strong>
          <!-- <small>典藏 · 表情包 · 发展史</small> -->
        </span>
      </RouterLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="header-panel"
        aria-label="切换导航菜单"
        @click="menuOpen = !menuOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div id="header-panel" class="header-panel" :class="{ 'is-open': menuOpen }">
        <nav class="primary-nav" aria-label="主导航">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="nav-link"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <HeaderCrawler />
      </div>
    </div>
  </header>
</template>