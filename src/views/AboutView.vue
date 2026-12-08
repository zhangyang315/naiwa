<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PageIntro from '@/components/common/PageIntro.vue'
</script>

<template>
  <div class="about-view">
    <div class="container">
      <PageIntro
        eyebrow="ABOUT THIS SITE"
        title="关于本站"
        description="奶蛙 Wiki 是一个 Vue 课程作业站点，把名画改编、表情包和发展史收进同一个站点。这一页的正文先空着，结构和入口已经占好位置，等有内容了直接往里填即可。"
      />

      <el-empty class="about-empty" description="关于本站的内容还没写，先空着">
        <RouterLink class="text-link" :to="{ name: 'home' }">回首页 →</RouterLink>
      </el-empty>
    </div>
  </div>
</template>
