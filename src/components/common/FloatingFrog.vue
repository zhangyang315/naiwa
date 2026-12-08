<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { memeItems } from '@/data/memes'

// 直接用表情包数据里的「桌宠」系列：待机 / 倾听 / 捧腹大笑
const IDLE_GIF = memeItems.find((item) => item.id === 'idle/奶蛙-桌宠-待机')?.src ?? ''
const LISTEN_GIF = memeItems.find((item) => item.id === 'idle/奶蛙-桌宠-倾听')?.src ?? ''
const BELLY_LAUGH_GIF = memeItems.find((item) => item.id === 'happy/奶蛙-桌宠-捧腹大笑')?.src ?? ''
const LAUGH_AUDIO = '/history/naiwa-laugh.mp3'

const FROG_SIZE_DESKTOP = 150
const FROG_SIZE_MOBILE = 112
const DOCK_RIGHT = 26
const DOCK_BOTTOM = 96
const BASE_SPEED_DESKTOP = 320
const BASE_SPEED_MOBILE = 240
const SPEED_STEP = 120
const MAX_SPEED = 1000

const frogSize = ref(FROG_SIZE_DESKTOP)
const pos = ref({ x: 0, y: 0 })
const running = ref(false)
const ready = ref(false)
const dragging = ref(false)
const facingLeft = ref(false)
// 跑动时「倾听」和「捧腹大笑」随机轮换
const runGif = ref(LISTEN_GIF)
const currentGif = computed(() => (running.value ? runGif.value : IDLE_GIF))

let rafId: number | undefined
let endTimer: number | undefined
let gifTimer: number | undefined
let lastTs = 0
// 方向用单位向量单独存，速度用标量存，点击加的是标量，撞边只翻方向
let dirX = 1
let dirY = 0
let speed = BASE_SPEED_DESKTOP
let liveSpeed = 0
let stopping = false
let stopStartTs = 0
let stopSpeed = 0
let hasStarted = false
let laughAudio: HTMLAudioElement | null = null

// 拖动状态：按下去先不动，位移超过阈值才算拖，避免和点击打架
let dragPointerId: number | null = null
let dragStartX = 0
let dragStartY = 0
let dragOriginX = 0
let dragOriginY = 0
let suppressClick = false

function dockPosition() {
  return {
    x: Math.max(12, window.innerWidth - frogSize.value - DOCK_RIGHT),
    y: Math.max(12, window.innerHeight - frogSize.value - DOCK_BOTTOM),
  }
}

function clampToViewport() {
  const maxX = Math.max(0, window.innerWidth - frogSize.value)
  const maxY = Math.max(0, window.innerHeight - frogSize.value)
  return {
    x: Math.min(Math.max(0, pos.value.x), maxX),
    y: Math.min(Math.max(0, pos.value.y), maxY),
  }
}

function homePositions() {
  frogSize.value = window.innerWidth < 640 ? FROG_SIZE_MOBILE : FROG_SIZE_DESKTOP
  // 出过一次门以后就不再强制回右下角，只保证还留在视口里
  pos.value = hasStarted ? clampToViewport() : dockPosition()
  if (!hasStarted) speed = baseSpeed()
}

// DVD 屏保式方向：随机取一个角，保证横竖都有分量，别贴着边蹭
function rollDirection() {
  const angle = Math.random() * Math.PI * 2
  let dx = Math.cos(angle)
  let dy = Math.sin(angle)
  const min = 0.3
  if (Math.abs(dx) < min) dx = Math.sign(dx || 1) * min
  if (Math.abs(dy) < min) dy = Math.sign(dy || 1) * min
  const len = Math.hypot(dx, dy)
  dirX = dx / len
  dirY = dy / len
  facingLeft.value = dirX < 0
}

function baseSpeed() {
  return window.innerWidth < 640 ? BASE_SPEED_MOBILE : BASE_SPEED_DESKTOP
}

function boostSpeed() {
  speed = Math.min(MAX_SPEED, speed + SPEED_STEP)
}

function step(ts: number) {
  if (!running.value) return
  if (!lastTs) lastTs = ts
  const dt = Math.min(0.05, (ts - lastTs) / 1000)
  lastTs = ts

  // 音频结束后进入减速段：速度按指数衰减，最后停在哪儿就是哪儿
  if (stopping) {
    if (!stopStartTs) stopStartTs = ts
    const decay = Math.exp(-(ts - stopStartTs) / 420)
    liveSpeed = stopSpeed * decay
    if (liveSpeed < 26) {
      liveSpeed = 0
      finishRun()
      return
    }
  }

  let x = pos.value.x + dirX * liveSpeed * dt
  let y = pos.value.y + dirY * liveSpeed * dt
  const maxX = Math.max(0, window.innerWidth - frogSize.value)
  const maxY = Math.max(0, window.innerHeight - frogSize.value)

  if (x <= 0) {
    x = 0
    dirX = Math.abs(dirX)
  } else if (x >= maxX) {
    x = maxX
    dirX = -Math.abs(dirX)
  }
  if (y <= 0) {
    y = 0
    dirY = Math.abs(dirY)
  } else if (y >= maxY) {
    y = maxY
    dirY = -Math.abs(dirY)
  }

  facingLeft.value = dirX < 0
  pos.value = { x, y }
  rafId = requestAnimationFrame(step)
}

// 跑动期间两张图随机切换，约 0.9 秒换一次
function rollRunGif() {
  runGif.value = Math.random() < 0.5 ? LISTEN_GIF : BELLY_LAUGH_GIF
}

function startGifShuffle() {
  rollRunGif()
  window.clearInterval(gifTimer)
  gifTimer = window.setInterval(rollRunGif, 900)
}

function stopGifShuffle() {
  window.clearInterval(gifTimer)
  gifTimer = undefined
}

function finishRun() {
  window.cancelAnimationFrame(rafId ?? 0)
  rafId = undefined
  running.value = false
  stopping = false
  stopStartTs = 0
  stopGifShuffle()
  // 停下来以后速度归位，下一轮点击重新从基础速度开始叠加
  speed = baseSpeed()
  laughAudio?.pause()
}

// 声音一停就开始减速，不瞬移、不回右下角
function beginDecel() {
  if (!running.value || stopping) return
  stopping = true
  stopStartTs = 0
  stopSpeed = liveSpeed
  window.clearTimeout(endTimer)
  endTimer = undefined
  laughAudio?.pause()
  // rAF 可能因为页面隐藏被挂起，保险起见再推一帧
  lastTs = 0
  window.cancelAnimationFrame(rafId ?? 0)
  rafId = requestAnimationFrame(step)
}

function playLaugh() {
  if (!laughAudio) {
    laughAudio = new Audio(LAUGH_AUDIO)
    laughAudio.volume = 0.95
    laughAudio.addEventListener('ended', beginDecel)
  }
  stopping = false
  stopStartTs = 0
  laughAudio.currentTime = 0
  laughAudio.play().catch(() => {
    // 播放被拦时靠计时器收尾，跑动照常结束
  })
  window.clearTimeout(endTimer)
  endTimer = window.setTimeout(beginDecel, 3600)
}

function triggerRun() {
  running.value = true
  hasStarted = true
  rollDirection()
  liveSpeed = speed
  startGifShuffle()
  playLaugh()
  lastTs = 0
  window.cancelAnimationFrame(rafId ?? 0)
  rafId = requestAnimationFrame(step)
}

function handleClick() {
  if (suppressClick) {
    suppressClick = false
    return
  }
  if (running.value) {
    // 跑动中每点一次加一档速度，方向不变；如果正在减速就直接提速续跑
    boostSpeed()
    stopping = false
    stopStartTs = 0
    liveSpeed = speed
    playLaugh()
    lastTs = 0
    if (!rafId) rafId = requestAnimationFrame(step)
    return
  }
  triggerRun()
}

// 拖动时先把跑动和音效都停掉，松手就留在落点
function pauseMotion() {
  window.clearTimeout(endTimer)
  endTimer = undefined
  window.cancelAnimationFrame(rafId ?? 0)
  rafId = undefined
  stopping = false
  stopStartTs = 0
  if (running.value) {
    running.value = false
    speed = baseSpeed()
  }
  stopGifShuffle()
  laughAudio?.pause()
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return
  dragPointerId = event.pointerId
  dragStartX = event.clientX
  dragStartY = event.clientY
  dragOriginX = pos.value.x
  dragOriginY = pos.value.y
  dragging.value = false
  suppressClick = false
  try {
    ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  } catch {
    // 个别环境不支持指针捕获，拖不动也无所谓
  }
}

function onPointerMove(event: PointerEvent) {
  if (dragPointerId === null || event.pointerId !== dragPointerId) return
  const dx = event.clientX - dragStartX
  const dy = event.clientY - dragStartY
  if (!dragging.value && Math.hypot(dx, dy) < 6) return
  if (!dragging.value) {
    dragging.value = true
    // 跑动中的话它已经从按下点跑开了一段，用当前位置反推原点，抓起来不跳
    dragOriginX = pos.value.x - dx
    dragOriginY = pos.value.y - dy
    pauseMotion()
  }
  const maxX = Math.max(0, window.innerWidth - frogSize.value)
  const maxY = Math.max(0, window.innerHeight - frogSize.value)
  pos.value = {
    x: Math.min(Math.max(0, dragOriginX + dx), maxX),
    y: Math.min(Math.max(0, dragOriginY + dy), maxY),
  }
  suppressClick = true
}

function onPointerUp(event: PointerEvent) {
  if (dragPointerId === null || event.pointerId !== dragPointerId) return
  dragPointerId = null
  if (dragging.value) {
    dragging.value = false
    hasStarted = true
    suppressClick = true
  }
}

onMounted(() => {
  homePositions()
  ready.value = true
  window.addEventListener('resize', homePositions)
})

onUnmounted(() => {
  window.removeEventListener('resize', homePositions)
  window.cancelAnimationFrame(rafId ?? 0)
  window.clearTimeout(endTimer)
  window.clearInterval(gifTimer)
  laughAudio?.pause()
})
</script>

<template>
  <button
    v-if="ready"
    class="floating-frog"
    :class="{ 'is-running': running, 'is-facing-left': facingLeft, 'is-dragging': dragging }"
    :style="{
      width: `${frogSize}px`,
      height: `${frogSize}px`,
      transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
    }"
    type="button"
    aria-label="点一下奶蛙，它会满屏乱跑并播放笑声；按住可以拖到任意位置"
    @click="handleClick"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
  >
    <img :src="currentGif" alt="奶蛙桌宠" draggable="false">
    <span v-if="running" class="floating-frog-tip">喝哈哈哈…</span>
  </button>
</template>
