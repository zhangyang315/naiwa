<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { memeItems } from '@/data/memes'

const RIGHT_GIF = memeItems.find((item) => item.id === 'moving/奶蛙-向右爬行')?.src ?? ''
const LEFT_GIF = memeItems.find((item) => item.id === 'moving/奶蛙-向左爬行')?.src ?? ''
const PIXEL_LAUGH_GIF = memeItems.find((item) => item.id === 'happy/奶蛙-捧腹大笑像素')?.src ?? ''
const LAUGH_AUDIO = '/history/naiwa-laugh.mp3'

const FROG_WIDTH = 66
const CRAWL_SPEED = 78

const trackRef = ref<HTMLElement | null>(null)
const x = ref(0)
const dir = ref<1 | -1>(1)
const laughing = ref(false)

const currentGif = computed(() => {
  if (laughing.value) return PIXEL_LAUGH_GIF
  return dir.value > 0 ? RIGHT_GIF : LEFT_GIF
})

let trackWidth = 0
let rafId: number | undefined
let lastTs = 0
let endTimer: number | undefined
let laughAudio: HTMLAudioElement | null = null
let observer: ResizeObserver | undefined

function maxX() {
  return Math.max(0, trackWidth - FROG_WIDTH)
}

function measure() {
  if (!trackRef.value) return
  trackWidth = trackRef.value.clientWidth
  x.value = Math.min(x.value, maxX())
}

function tick(ts: number) {
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts

  if (!laughing.value) {
    let next = x.value + dir.value * CRAWL_SPEED * dt
    if (next <= 0) {
      next = 0
      dir.value = 1
    } else if (next >= maxX()) {
      next = maxX()
      dir.value = -1
    }
    x.value = next
  }

  rafId = requestAnimationFrame(tick)
}

function stopLaugh() {
  window.clearTimeout(endTimer)
  endTimer = undefined
  laughing.value = false
  laughAudio?.pause()
  lastTs = 0
}

function playLaugh() {
  if (!laughAudio) {
    laughAudio = new Audio(LAUGH_AUDIO)
    laughAudio.volume = 0.9
    laughAudio.addEventListener('ended', stopLaugh)
  }
  laughing.value = true
  laughAudio.currentTime = 0
  laughAudio.play().catch(() => {
    // 播放被拦就靠计时器兜底换回爬行图
  })
  window.clearTimeout(endTimer)
  endTimer = window.setTimeout(stopLaugh, 3600)
}

function onLaughClick() {
  playLaugh()
}

onMounted(() => {
  x.value = 0
  measure()
  if (typeof ResizeObserver !== 'undefined' && trackRef.value) {
    observer = new ResizeObserver(measure)
    observer.observe(trackRef.value)
  }
  window.addEventListener('resize', measure)
  rafId = requestAnimationFrame(tick)
})

onUnmounted(() => {
  window.cancelAnimationFrame(rafId ?? 0)
  window.clearTimeout(endTimer)
  window.removeEventListener('resize', measure)
  observer?.disconnect()
  laughAudio?.pause()
})
</script>

<template>
  <div ref="trackRef" class="header-crawler">
    <button
      class="header-crawler-frog"
      :class="{ 'is-laughing': laughing }"
      type="button"
      aria-label="点一下爬行的奶蛙，它会听着哈哈大笑"
      :style="{ transform: `translateX(${x}px)` }"
      @click="onLaughClick"
    >
      <img :src="currentGif" alt="奶蛙爬行" draggable="false">
    </button>
  </div>
</template>
