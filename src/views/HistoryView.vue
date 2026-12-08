<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Link } from '@element-plus/icons-vue'
import PageIntro from '@/components/common/PageIntro.vue'
import {
  familyTiers,
  glossaryTerms,
  historyFacts,
  historyTimeline,
  sourceRepo,
} from '@/data/history'

// 档案表格随窗口宽度在 3 / 2 / 1 列之间切换
const factColumns = ref(3)

function syncFactColumns() {
  const width = window.innerWidth
  factColumns.value = width < 640 ? 1 : width < 1024 ? 2 : 3
}

onMounted(() => {
  syncFactColumns()
  window.addEventListener('resize', syncFactColumns)
})

onUnmounted(() => {
  window.removeEventListener('resize', syncFactColumns)
})
</script>

<template>
  <div class="history-view">
    <div class="container">
      <PageIntro
        eyebrow="ORIGIN STORY"
        title="奶蛙发展史"
        description="从 2020 年的奶龙母体，到 2024 年星野 AI 头像的一次生成偏差，再到 2026 年的奶家人宇宙。这里的编年史与谱系整理自开源归档站 NAIWA HUB。"
      >
        <div class="history-actions">
          <RouterLink class="button button-primary" :to="{ name: 'collection' }">
            看看奶蛙典藏
          </RouterLink>
          <RouterLink class="button button-ghost" :to="{ name: 'stickers' }">
            浏览表情包
          </RouterLink>
        </div>
      </PageIntro>

      <!-- <el-alert
        class="source-alert"
        type="info"
        show-icon
        :closable="false"
        title="资料说明"
      >
        <p>
          本页编年史、11 阶奶家人谱系与黑话词典，整理自开源仓库 BloodYi/nailong.noshower.com（奶蛙导航站 NAIWA HUB），已重新组织为本站叙述。
        </p>
        <a class="source-link" :href="sourceRepo" target="_blank" rel="noopener noreferrer">
          <el-icon><Link /></el-icon>
          查看仓库
        </a>
      </el-alert> -->

      <section class="history-overview">
        <div class="section-heading">
          <div>
            <span class="eyebrow">QUICK FACTS</span>
            <h2>奶蛙档案</h2>
          </div>
        </div>

        <el-descriptions
          class="history-descriptions"
          :column="factColumns"
          border
        >
          <el-descriptions-item
            v-for="fact in historyFacts"
            :key="fact.label"
            :label="fact.label"
          >
            {{ fact.value }}
          </el-descriptions-item>
        </el-descriptions>
      </section>

      <section class="history-timeline-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">TIMELINE</span>
            <h2>发展时间线</h2>
          </div>
          <span class="collection-count">{{ historyTimeline.length }} 个节点</span>
        </div>

        <el-timeline class="history-timeline">
          <el-timeline-item
            v-for="(event, index) in historyTimeline"
            :key="event.title"
            placement="top"
            size="large"
          >
            <template #dot>
              <span class="timeline-dot">{{ String(index + 1).padStart(2, '0') }}</span>
            </template>

            <div class="timeline-card">
              <span class="timeline-date">{{ event.date }}</span>
              <h3>{{ event.title }}</h3>
              <p>{{ event.description }}</p>
            </div>
          </el-timeline-item>
        </el-timeline>
      </section>

      <section class="history-family-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">THE NAIWA FAMILY</span>
            <h2>奶家人谱系</h2>
          </div>
          <span class="collection-count">11 阶 · 从奶鼠到奶蛙</span>
        </div>

        <p class="family-lead">
          在二创社群里，奶蛙并不是孤零零的一只。网友以它的身形为模板，一路衍生出奶鼠、奶蛋、奶鸡、奶猫、奶狗、奶包、奶猪、奶粉、奶pa 和它的原版胞兄奶龙，凑成了一条从最小到最大的 11 阶进化链。点击立绘可以放大查看。
        </p>

        <div class="family-grid">
          <article
            v-for="tier in familyTiers"
            :key="tier.level"
            class="family-card"
            :style="{ '--tier-color': tier.accent }"
          >
            <div class="family-figure">
              <el-image
                class="family-image"
                :src="tier.image"
                :alt="`${tier.name}立绘`"
                :preview-src-list="[tier.image]"
                fit="cover"
                loading="lazy"
                preview-teleported
                hide-on-click-modal
              >
                <template #error>
                  <div class="family-image-fallback">
                    <img src="/frog.png" alt="">
                  </div>
                </template>
              </el-image>
              <span class="family-level">Lv.{{ tier.level }}</span>
            </div>

            <div class="family-body">
              <div class="family-head">
                <h3>{{ tier.name }}</h3>
                <span class="family-en">{{ tier.en }}</span>
              </div>

              <div class="family-tags">
                <el-tag size="small" effect="plain" round>{{ tier.rank }}</el-tag>
                <el-tag size="small" type="success" effect="plain" round>{{ tier.trait }}</el-tag>
              </div>

              <p class="family-quote">{{ tier.quote }}</p>
              <p class="family-desc">{{ tier.description }}</p>
            </div>
          </article>
        </div>
      </section>

      <section class="history-glossary-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">GLOSSARY</span>
            <h2>黑话词典</h2>
          </div>
          <span class="collection-count">{{ glossaryTerms.length }} 条</span>
        </div>

        <div class="glossary-grid">
          <article v-for="term in glossaryTerms" :key="term.term" class="glossary-card">
            <el-tag class="glossary-tag" size="small" effect="light" round>{{ term.tag }}</el-tag>
            <h3>{{ term.term }}</h3>
            <p>{{ term.body }}</p>
          </article>
        </div>
      </section>

      <section class="history-outro">
        <p>「母惧兄厌，父恨人嫌。非龙不蛙，何为真我？」</p>
        <RouterLink class="text-link" :to="{ name: 'stickers' }">
          去表情包里找它 →
        </RouterLink>
      </section>
    </div>
  </div>
</template>