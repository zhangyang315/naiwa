<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Clock, CollectionTag, Picture, Right } from '@element-plus/icons-vue'
import { collectionWorks, type CollectionWork } from '@/data/collection'
import { memeItems } from '@/data/memes'
import { familyTiers } from '@/data/history'

const entries = [
  {
    number: '01',
    eyebrow: 'CURATED COLLECTION',
    title: '奶蛙典藏',
    description: '二十幅名画改编，从梵高、葛饰北斋到清明上河图，一次看完。',
    action: '进入典藏',
    route: 'collection',
    count: `${collectionWorks.length} 幅作品`,
    icon: Picture,
  },
  {
    number: '02',
    eyebrow: 'STICKER PACK',
    title: '表情包专区',
    description: '一百三十二张奶蛙表情，按情绪分类筛选、搜索，还能直接保存。',
    action: '浏览表情包',
    route: 'stickers',
    count: `${memeItems.length} 张表情`,
    icon: CollectionTag,
  },
  {
    number: '03',
    eyebrow: 'ORIGIN STORY',
    title: '奶蛙发展史',
    description: '从一次 AI 头像偏差，到短视频二创和校园里的黄色立牌。',
    action: '看看来历',
    route: 'history',
    count: `${familyTiers.length} 阶谱系`,
    icon: Clock,
  },
]

const stats = [
  { value: collectionWorks.length, suffix: '幅', label: '名画改编典藏' },
  { value: memeItems.length, suffix: '张', label: '可保存表情包' },
  { value: familyTiers.length, suffix: '阶', label: '奶家人进化链' },
]

const featuredIds = ['starry-night', 'great-wave', 'qingming-festival']
const featuredWorks = computed<CollectionWork[]>(() =>
  featuredIds
    .map((id) => collectionWorks.find((work) => work.id === id))
    .filter((work): work is CollectionWork => Boolean(work)),
)

// 镇站奶蛙：点一下切到狂笑动图并播放「喝哈哈哈」原声，播完切回托腮静态图
const IDLE_IMAGE = '/history/chars/11_naiwa.jpg'
const LAUGH_GIFS = ['/history/hero_belly_laugh.gif', '/history/m03_twitch_laugh.gif']
const LAUGH_AUDIO = '/history/naiwa-laugh.mp3'

const laughCount = ref(0)
const laughing = ref(false)
const laughGif = ref(LAUGH_GIFS[0])

let resetTimer: number | undefined
let laughAudio: HTMLAudioElement | null = null

const mascotHint = computed(() =>
  laughing.value ? ' 喝哈哈哈！捂肚狂笑中…' : '点一下奶蛙，看它捂肚狂笑',
)

function stopLaugh() {
  window.clearTimeout(resetTimer)
  laughing.value = false
}

function triggerLaugh() {
  laughCount.value += 1
  // 每第三次换成抽动版动图，连点不至于是同一张
  laughGif.value = laughCount.value % 3 === 0 ? LAUGH_GIFS[1]! : LAUGH_GIFS[0]!
  laughing.value = true

  window.clearTimeout(resetTimer)

  if (!laughAudio) {
    laughAudio = new Audio(LAUGH_AUDIO)
    laughAudio.volume = 0.95
    laughAudio.addEventListener('ended', stopLaugh)
  }
  laughAudio.currentTime = 0
  laughAudio.play().catch(() => {
    // 浏览器拦截自动播放时，靠计时器复位，画面照常笑完
  })

  resetTimer = window.setTimeout(stopLaugh, 3600)
}

onUnmounted(() => {
  window.clearTimeout(resetTimer)
  laughAudio?.pause()
})
</script>

<template>
  <div class="home-view">
    <section class="home-hero">
      <div class="container home-hero-grid">
        <div class="home-hero-copy">
          <span class="eyebrow">WELCOME TO NAIWA WIKI</span>
          <h1>奶蛙 Wiki<span>吼啦干巴爹</span></h1>
          <p>
            从名画典藏到表情包，从谱系档案到发展史，这里把关于奶蛙的一切，
            装进同一个软乎乎的黄色小盒子。
          </p>

          <div class="hero-actions">
            <el-button type="primary" size="large" @click="$router.push({ name: 'collection' })">
              进入奶蛙典藏
              <el-icon class="el-icon--right"><Right /></el-icon>
            </el-button>
            <el-button size="large" @click="$router.push({ name: 'stickers' })">
              浏览表情包
            </el-button>
            <RouterLink class="text-link" :to="{ name: 'history' }">
              奶蛙是怎么来的？→
            </RouterLink>
          </div>
        </div>

        <div class="home-hero-visual">
          <div class="home-hero-pond-area">
            <button
              class="home-hero-pond"
              :class="{ 'is-laughing': laughing }"
              type="button"
              :aria-label="`点一下奶蛙，触发捂肚狂笑（已狂笑 ${laughCount} 次）`"
              @click="triggerLaugh"
            >
              <img class="home-hero-layer" :src="IDLE_IMAGE" alt="镇站奶蛙：托腮沉思">
              <img
                v-if="laughing"
                :key="laughCount"
                class="home-hero-layer"
                :src="laughGif"
                alt="奶蛙捂肚狂笑的动图"
              >
              <span v-if="laughing" class="home-hero-sound">🔊 喝哈哈哈…</span>
            </button>
            <span class="spark spark-one">✦</span>
            <span class="spark spark-two">✦</span>
            <span class="spark spark-three">✧</span>
            <div class="floating-note note-left">喝哈哈哈....</div>
            <div class="floating-note note-right">吼啦干巴爹</div>
          </div>

          <div class="home-hero-mascot-meta" :class="{ 'is-laughing': laughing }">
            <span class="home-hero-mascot-hint">{{ mascotHint }}</span>
            <span class="home-hero-laugh-count">累计狂笑 <strong>{{ laughCount }}</strong> 次</span>
          </div>
        </div>
      </div>
    </section>

    <!-- <section class="home-stats">
      <div class="container">
        <el-row :gutter="18">
          <el-col v-for="stat in stats" :key="stat.label" :xs="24" :sm="8">
            <div class="home-stat">
              <el-statistic :value="stat.value">
                <template #suffix>{{ stat.suffix }}</template>
              </el-statistic>
              <span class="home-stat-label">{{ stat.label }}</span>
            </div>
          </el-col>
        </el-row>
      </div>
    </section> -->

    <section class="home-sections">
      <div class="container">
        <div class="section-heading">
          <div>
            <span class="eyebrow">SITEMAP</span>
            <h2>从这里开始</h2>
          </div>
        </div>

        <el-row :gutter="20">
          <el-col v-for="entry in entries" :key="entry.route" :xs="24" :md="8">
            <RouterLink :to="{ name: entry.route }" class="home-entry-link">
              <el-card shadow="hover" class="home-entry">
                <div class="home-entry-head">
                  <span class="home-entry-icon"><el-icon><component :is="entry.icon" /></el-icon></span>
                  <span class="home-entry-number">{{ entry.number }}</span>
                </div>
                <span class="eyebrow">{{ entry.eyebrow }}</span>
                <h3>{{ entry.title }}</h3>
                <p>{{ entry.description }}</p>
                <div class="home-entry-foot">
                  <el-tag type="warning" effect="plain" round size="small">{{ entry.count }}</el-tag>
                  <span class="home-entry-action">{{ entry.action }} <span aria-hidden="true">→</span></span>
                </div>
              </el-card>
            </RouterLink>
          </el-col>
        </el-row>
      </div>
    </section>

    <section class="home-featured section-soft">
      <div class="container">
        <div class="section-heading">
          <div>
            <span class="eyebrow">COLLECTION HIGHLIGHTS</span>
            <h2>典藏精选</h2>
          </div>
          <RouterLink class="text-link" :to="{ name: 'collection' }">
            查看全部典藏 →
          </RouterLink>
        </div>

        <el-row :gutter="18">
          <el-col v-for="work in featuredWorks" :key="work.id" :xs="24" :sm="8">
            <RouterLink :to="{ name: 'collection' }" class="home-work-link">
              <el-card shadow="hover" :body-style="{ padding: '0' }" class="home-work">
                <el-image :src="work.image" :alt="work.title" fit="cover" loading="lazy" class="home-work-image">
                  <template #error>
                    <div class="home-work-fallback"><img src="/frog.png" alt=""></div>
                  </template>
                </el-image>
                <div class="home-work-body">
                  <el-tag type="warning" size="small" round>{{ work.era }}</el-tag>
                  <strong>{{ work.title }}</strong>
                  <span class="home-work-meta">{{ work.original }} · {{ work.artist }}</span>
                </div>
              </el-card>
            </RouterLink>
          </el-col>
        </el-row>
      </div>
    </section>

    <!-- <section class="home-cta">
      <div class="container home-cta-inner">
        <div>
          <span class="eyebrow">ORIGIN STORY</span>
          <h2>一只青蛙，怎么变成全网奶蛙的？</h2>
          <p>从 2023 年的一次 AI 头像偏差，到 2026 年的校园立牌与赛博美术馆，档案都在这儿。</p>
        </div>
        <el-button type="primary" size="large" @click="$router.push({ name: 'history' })">
          读奶蛙发展史
          <el-icon class="el-icon--right"><Right /></el-icon>
        </el-button>
      </div>
    </section> -->
  </div>
</template>
