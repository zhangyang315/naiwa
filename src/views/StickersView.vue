<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Download, Search } from '@element-plus/icons-vue'
import PageIntro from '@/components/common/PageIntro.vue'
import { memeCategories, memeItems, type MemeItem } from '@/data/memes'

const activeCategory = ref('all')
const keyword = ref('')
const selectedMeme = ref<MemeItem | null>(null)

const dialogVisible = computed<boolean>({
  get: () => selectedMeme.value !== null,
  set: (visible) => {
    if (!visible) selectedMeme.value = null
  },
})

const filteredMemeItems = computed<MemeItem[]>(() => {
  const text = keyword.value.trim().toLowerCase()

  return memeItems.filter((meme) => {
    const matchesCategory = activeCategory.value === 'all' || meme.category === activeCategory.value
    const matchesText =
      !text ||
      meme.name.toLowerCase().includes(text) ||
      meme.categoryLabel.includes(text) ||
      meme.fileName.toLowerCase().includes(text)

    return matchesCategory && matchesText
  })
})

function openMeme(meme: MemeItem) {
  selectedMeme.value = meme
}

function resetFilters() {
  keyword.value = ''
  activeCategory.value = 'all'
}

// 用临时 <a download> 触发浏览器保存，并用 ElMessage 给出反馈
function downloadMeme(meme: MemeItem) {
  const link = document.createElement('a')
  link.href = meme.src
  link.download = meme.fileName
  link.click()

  ElMessage({
    message: `已保存「${meme.name}」`,
    type: 'success',
    duration: 1600,
  })
}

function handleImageError(event: Event) {
  const image = event.target as HTMLImageElement
  image.src = '/frog.png'
}
</script>

<template>
  <div class="sticker-view">
    <div class="container">
      <PageIntro
        eyebrow="STICKER PACK"
        title="表情包专区"
        description="这里收录了来自 naiwa-meme-pack 的 132 张奶蛙表情包。你可以按分类筛选、搜索名称，也可以直接保存图片。"
      >
        <div class="hero-actions">
          <RouterLink class="button button-primary" :to="{ name: 'collection' }">
            看看奶蛙典藏
          </RouterLink>
          <RouterLink class="button button-ghost" :to="{ name: 'history' }">
            了解奶蛙来历
          </RouterLink>
        </div>
      </PageIntro>

      <section class="sticker-section meme-section">
        <div class="section-heading">
          <div>
            <span class="eyebrow">COMMUNITY PACK</span>
            <h2>奶蛙表情包合集</h2>
          </div>
          <span class="collection-count">共 {{ memeItems.length }} 张</span>
        </div>

        <div class="meme-toolbar">
          <el-radio-group v-model="activeCategory" class="meme-categories">
            <el-radio-button value="all">全部 {{ memeItems.length }}</el-radio-button>
            <el-radio-button
              v-for="category in memeCategories"
              :key="category.value"
              :value="category.value"
            >
              {{ category.label }} {{ category.count }}
            </el-radio-button>
          </el-radio-group>

          <el-input
            v-model="keyword"
            class="meme-search"
            :prefix-icon="Search"
            placeholder="搜索表情名称..."
            clearable
          />
        </div>

        <p class="meme-result">
          找到 <strong>{{ filteredMemeItems.length }}</strong> 张表情
        </p>

        <div v-if="filteredMemeItems.length" class="meme-grid">
          <article v-for="meme in filteredMemeItems" :key="meme.id" class="meme-card">
            <button class="meme-preview" type="button" @click="openMeme(meme)">
              <img
                :src="meme.src"
                :alt="meme.name"
                loading="lazy"
                @error="handleImageError"
              >
              <el-tag class="meme-category" size="small" effect="light" round>
                {{ meme.categoryLabel }}
              </el-tag>
            </button>

            <div class="meme-card-body">
              <strong :title="meme.name">{{ meme.name }}</strong>
              <el-button
                class="meme-download"
                size="small"
                plain
                :icon="Download"
                @click="downloadMeme(meme)"
              >
                保存
              </el-button>
            </div>
          </article>
        </div>

        <el-empty v-else description="没有找到匹配的表情，换个关键词试试">
          <el-button type="primary" plain @click="resetFilters">清空筛选条件</el-button>
        </el-empty>
      </section>

      <section class="section-soft sticker-note">
        <span class="eyebrow">USAGE NOTE</span>
        <h2>使用说明</h2>
        <p>
          这里的 132 张表情来自 naiwa-meme-pack 仓库。点击表情可以放大查看，点击「保存」会用浏览器原生下载把图片存到本地。
        </p>
      </section>
    </div>

    <el-dialog
      v-model="dialogVisible"
      class="meme-dialog"
      width="min(560px, 92vw)"
      align-center
      append-to-body
      destroy-on-close
    >
      <template #header>
        <div v-if="selectedMeme" class="meme-dialog-head">
          <el-tag size="small" effect="light" round>{{ selectedMeme.categoryLabel }}</el-tag>
          <h3>{{ selectedMeme.name }}</h3>
        </div>
      </template>

      <div v-if="selectedMeme" class="meme-dialog-body">
        <div class="meme-dialog-image">
          <img :src="selectedMeme.src" :alt="selectedMeme.name" @error="handleImageError">
        </div>
      </div>

      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
        <el-button
          v-if="selectedMeme"
          type="primary"
          :icon="Download"
          @click="downloadMeme(selectedMeme)"
        >
          保存表情
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>