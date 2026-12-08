<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Search } from '@element-plus/icons-vue'
import PageIntro from '@/components/common/PageIntro.vue'
import { collectionWorks, type CollectionGroup, type CollectionWork } from '@/data/collection'

const keyword = ref('')
const activeGroup = ref<'all' | CollectionGroup>('all')
const selectedWork = ref<CollectionWork | null>(null)

// el-dialog 用 v-model 控制显隐，这里用一个带 setter 的计算属性把它和选中的作品绑定
const dialogVisible = computed<boolean>({
  get: () => selectedWork.value !== null,
  set: (visible) => {
    if (!visible) selectedWork.value = null
  },
})

const filteredWorks = computed<CollectionWork[]>(() => {
  const text = keyword.value.trim().toLowerCase()

  return collectionWorks.filter((work) => {
    const matchesGroup = activeGroup.value === 'all' || work.group === activeGroup.value
    const matchesText =
      !text ||
      [work.title, work.original, work.artist, work.era].join(' ').toLowerCase().includes(text)

    return matchesGroup && matchesText
  })
})

const selectedNumber = computed(() => {
  if (!selectedWork.value) return ''
  const index = collectionWorks.findIndex((work) => work.id === selectedWork.value?.id)
  return String(index + 1).padStart(2, '0')
})

function openWork(work: CollectionWork) {
  selectedWork.value = work
}

function handleImageError(event: Event) {
  const image = event.target as HTMLImageElement
  image.src = '/frog.png'
}

function resetFilters() {
  keyword.value = ''
  activeGroup.value = 'all'
}
</script>

<template>
  <div class="collection-view">
    <div class="container">
      <PageIntro
        eyebrow="CURATED COLLECTION"
        title="奶蛙典藏"
        description="从奶蛙博物馆中精选二十幅馆藏，横跨文艺复兴、印象派、浮世绘与中国长卷名作。点击任意作品，可以阅读它的展签与策展笔记。"
      >
        <div class="hero-actions">
          <RouterLink class="button button-primary" :to="{ name: 'history' }">
            奶蛙发展史
          </RouterLink>
          <RouterLink class="button button-ghost" :to="{ name: 'stickers' }">
            表情包专区
          </RouterLink>
        </div>
      </PageIntro>

      <section class="collection-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">GALLERY</span>
            <h2>馆藏精选</h2>
          </div>
          <span class="collection-count">共 {{ collectionWorks.length }} 幅作品</span>
        </div>

        <div class="collection-toolbar">
          <el-radio-group v-model="activeGroup" class="collection-groups">
            <el-radio-button value="all">全部</el-radio-button>
            <el-radio-button value="world">世界名画</el-radio-button>
            <el-radio-button value="china">中国长卷</el-radio-button>
          </el-radio-group>

          <el-input
            v-model="keyword"
            class="collection-search"
            :prefix-icon="Search"
            placeholder="搜索作品、原作或艺术家"
            clearable
          />
        </div>

        <p class="collection-result">
          找到 <strong>{{ filteredWorks.length }}</strong> 幅作品
        </p>

        <div v-if="filteredWorks.length" class="collection-grid">
          <article v-for="work in filteredWorks" :key="work.id" class="art-card">
            <button class="art-card-button" type="button" @click="openWork(work)">
              <span class="art-image-wrap">
                <img
                  :src="work.image"
                  :alt="`${work.title}，${work.original}`"
                  loading="lazy"
                  @error="handleImageError"
                >
                <el-tag class="art-badge" type="warning" effect="dark" round size="small">
                  {{ work.era }}
                </el-tag>
              </span>
              <span class="art-card-body">
                <span class="art-original">{{ work.original }}</span>
                <strong class="art-title">{{ work.title }}</strong>
                <span class="art-meta">{{ work.artist }} · {{ work.year }}</span>
                <span class="art-summary">{{ work.summary }}</span>
                <span class="art-more">查看作品 <span aria-hidden="true">→</span></span>
              </span>
            </button>
          </article>
        </div>

        <el-empty v-else description="没有找到匹配的作品，试试换个关键词">
          <el-button type="primary" plain @click="resetFilters">清空筛选条件</el-button>
        </el-empty>
      </section>

      <!-- <section class="collection-note">
        <span class="eyebrow">ABOUT THE GALLERY</span>
        <h2>关于这个分区</h2>
        <p>
          这里的作品均来自桌面版《奶蛙博物馆》，由本站重新整理为馆藏式卡片。每张卡片保留原作参照、艺术家与年代信息，展签说明则用于帮助理解原作与奶蛙改编之间的关系。
        </p>
        <RouterLink class="text-link" :to="{ name: 'collection', hash: '#top' }">
          回到顶部 →
        </RouterLink>
      </section> -->
    </div>

    <el-dialog
      v-model="dialogVisible"
      class="art-dialog"
      width="min(940px, 92vw)"
      top="6vh"
      append-to-body
      destroy-on-close
    >
      <template #header>
        <div v-if="selectedWork" class="art-dialog-head">
          <span class="eyebrow">COLLECTION NO. {{ selectedNumber }}</span>
          <h2>{{ selectedWork.title }}</h2>
          <p>{{ selectedWork.original }}</p>
        </div>
      </template>

      <div v-if="selectedWork" class="art-dialog-grid">
        <div class="art-dialog-image">
          <img :src="selectedWork.image" :alt="selectedWork.title" @error="handleImageError">
        </div>

        <div class="art-dialog-body">
          <el-descriptions :column="3" border size="small" class="art-descriptions">
            <el-descriptions-item label="艺术家">
              {{ selectedWork.artist }}
            </el-descriptions-item>
            <el-descriptions-item label="年代">
              {{ selectedWork.year }}
            </el-descriptions-item>
            <el-descriptions-item label="流派">
              {{ selectedWork.era }}
            </el-descriptions-item>
          </el-descriptions>

          <p class="art-dialog-summary">{{ selectedWork.summary }}</p>

          <div class="art-curatorial">
            <span class="eyebrow">CURATOR'S NOTE</span>
            <p>{{ selectedWork.note }}</p>
          </div>
        </div>
      </div>

      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="dialogVisible = false">返回馆藏</el-button>
      </template>
    </el-dialog>
  </div>
</template>