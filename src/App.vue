<script setup lang="ts">
import { RouterView } from 'vue-router'
import { Top } from '@element-plus/icons-vue'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import FloatingFrog from '@/components/common/FloatingFrog.vue'
</script>

<template>
  <el-config-provider :locale="zhCn">
    <div class="app-shell">
      <AppHeader />

      <main id="main-content" class="app-main">
        <RouterView v-slot="{ Component }">
          <Transition name="page" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>

      <AppFooter />

      <FloatingFrog />

      <el-backtop :right="32" :bottom="40" :visibility-height="600">
        <span class="backtop-inner"><el-icon><Top /></el-icon></span>
      </el-backtop>
    </div>
  </el-config-provider>
</template>