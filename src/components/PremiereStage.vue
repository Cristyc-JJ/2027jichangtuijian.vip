<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const STORAGE_KEY = 'jc2027_premiere_seen'

const emit = defineEmits<{
  (e: 'revealed'): void
}>()

// 'stage' = interactive scroll-driven curtain | 'auto' = button auto-play | 'done' = exited
const phase = ref<'stage' | 'auto' | 'done'>('stage')
const forcedReplay = ref(false)

// Scroll-driven curtain progress (0 = closed, 1 = fully open)
const targetProgress = ref(0)
const openProgress = ref(0)
let rafId: number | null = null
let autoTimer: ReturnType<typeof setTimeout> | null = null
let touchStartY = 0

function markSeen() {
  try {
    localStorage.setItem(STORAGE_KEY, '1')
  } catch {
    // ignore storage errors
  }
}

function stopLoop() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  if (autoTimer) {
    clearTimeout(autoTimer)
    autoTimer = null
  }
}

function setBodyScrollLock(locked: boolean) {
  if (typeof document === 'undefined') return
  document.documentElement.style.overflow = locked ? 'hidden' : ''
  document.body.style.overflow = locked ? 'hidden' : ''
}

function finishReveal() {
  stopLoop()
  targetProgress.value = 1
  openProgress.value = 1
  phase.value = 'done'
  forcedReplay.value = false
  setBodyScrollLock(false)
  markSeen()
  emit('revealed')
}

function tick() {
  if (phase.value === 'done') {
    rafId = null
    return
  }
  const diff = targetProgress.value - openProgress.value
  openProgress.value += diff * 0.14
  if (Math.abs(diff) < 0.002) {
    openProgress.value = targetProgress.value
  }
  if (openProgress.value >= 0.985 && targetProgress.value >= 1) {
    finishReveal()
    return
  }
  rafId = requestAnimationFrame(tick)
}

function ensureLoop() {
  if (rafId === null && phase.value !== 'done') {
    rafId = requestAnimationFrame(tick)
  }
}

function handleWheel(e: WheelEvent) {
  if (phase.value !== 'stage') return
  // Intercept vertical scroll while stage curtain is still covering the page
  if (e.deltaY !== 0) {
    e.preventDefault()
    e.stopPropagation()
    const step = e.deltaY / 420
    targetProgress.value = Math.min(1, Math.max(0, targetProgress.value + step))
    ensureLoop()
    // Once user pulls past 70%, gently finish parting the rest of the curtain
    if (targetProgress.value >= 0.70) {
      targetProgress.value = 1
    }
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (phase.value !== 'stage') return
  if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
    e.preventDefault()
    targetProgress.value = Math.min(1, targetProgress.value + 0.35)
    ensureLoop()
    if (targetProgress.value >= 0.70) {
      targetProgress.value = 1
    }
  }
}

function handleTouchStart(e: TouchEvent) {
  if (phase.value !== 'stage') return
  touchStartY = e.touches[0]?.clientY ?? 0
}

function handleTouchMove(e: TouchEvent) {
  if (phase.value !== 'stage') return
  const y = e.touches[0]?.clientY ?? touchStartY
  const dy = touchStartY - y
  if (Math.abs(dy) > 2) {
    e.preventDefault()
    touchStartY = y
    targetProgress.value = Math.min(1, Math.max(0, targetProgress.value + dy / 420))
    ensureLoop()
    if (targetProgress.value >= 0.74) {
      targetProgress.value = 1
    }
  }
}

function startAutoOpen() {
  if (phase.value === 'done') return
  phase.value = 'auto'
  targetProgress.value = 1
  ensureLoop()
  // Safety finish fallback in case tab is throttled
  autoTimer = setTimeout(() => {
    if (phase.value !== 'done') finishReveal()
  }, 2400)
}

function skipPremiere() {
  finishReveal()
}

function replayPremiere() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore
  }
  stopLoop()
  forcedReplay.value = true
  targetProgress.value = 0
  openProgress.value = 0
  phase.value = 'stage'
  window.scrollTo({ top: 0, behavior: 'auto' })
  setBodyScrollLock(true)
}

defineExpose({ replayPremiere })

const leftCurtainStyle = computed(() => {
  const p = openProgress.value
  const tx = -(p * 104)
  const ry = p * 20
  const sx = p * -1.4
  return {
    transform: `translate3d(${tx}%, 0, 0) rotateY(${ry}deg) skewY(${sx}deg)`
  }
})

const rightCurtainStyle = computed(() => {
  const p = openProgress.value
  const tx = p * 104
  const ry = -(p * 20)
  const sx = p * 1.4
  return {
    transform: `translate3d(${tx}%, 0, 0) rotateY(${ry}deg) skewY(${sx}deg)`
  }
})

const centerStyle = computed(() => {
  const p = openProgress.value
  const opacity = Math.max(0, 1 - p * 1.65)
  const scale = 1 + p * 0.08
  const ty = -(p * 34)
  return {
    opacity,
    transform: `translate3d(0, ${ty}px, 0) scale(${scale})`
  }
})

const backdropStyle = computed(() => {
  const p = openProgress.value
  return {
    opacity: Math.max(0, 1 - Math.pow(p, 1.35))
  }
})

const slitStyle = computed(() => {
  const p = openProgress.value
  return {
    opacity: p > 0.01 ? Math.min(1, p * 2.2) * (1 - p * 0.85) : 0,
    width: `${Math.max(2, p * 90)}vw`
  }
})

onMounted(() => {
  // Always bind listeners so replayPremiere() works even under reduced-motion
  window.addEventListener('wheel', handleWheel, { passive: false })
  window.addEventListener('touchstart', handleTouchStart, { passive: true })
  window.addEventListener('touchmove', handleTouchMove, { passive: false })
  window.addEventListener('keydown', handleKeydown)

  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    phase.value = 'done'
    setBodyScrollLock(false)
    emit('revealed')
    return
  }
  try {
    if (localStorage.getItem(STORAGE_KEY) === '1') {
      phase.value = 'done'
      setBodyScrollLock(false)
      emit('revealed')
      return
    }
  } catch {
    // ignore
  }
  setBodyScrollLock(true)
})

onUnmounted(() => {
  stopLoop()
  setBodyScrollLock(false)
  window.removeEventListener('wheel', handleWheel)
  window.removeEventListener('touchstart', handleTouchStart)
  window.removeEventListener('touchmove', handleTouchMove)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div
    class="prm-root"
    :class="[`is-${phase}`, { 'is-forced': forcedReplay }]"
    role="region"
    aria-label="2027年度机场推荐榜单首映礼舞台"
    :aria-hidden="phase === 'done'"
    @wheel.prevent="handleWheel"
  >
    <!-- Deep Midnight Stage Backdrop + Volumetric Spotlight + Floor Reflection -->
    <div class="prm-backdrop" :style="backdropStyle" aria-hidden="true">
      <div class="prm-spotlight" />
      <div class="prm-light-slit" :style="slitStyle" />
      <div class="prm-particles">
        <span v-for="n in 14" :key="n" class="prm-dust" :class="`d-${n}`" />
      </div>
      <div class="prm-floor" />
    </div>

    <!-- Left 3D Living Wind-Billowing Curtain -->
    <div class="prm-curtain-track prm-left-track" :style="leftCurtainStyle" aria-hidden="true">
      <div class="prm-curtain-fabric prm-wind-left">
        <div class="prm-curtain-ripple" />
        <div class="prm-curtain-sheen" />
        <div class="prm-curtain-hem" />
      </div>
    </div>

    <!-- Right 3D Living Wind-Billowing Curtain -->
    <div class="prm-curtain-track prm-right-track" :style="rightCurtainStyle" aria-hidden="true">
      <div class="prm-curtain-fabric prm-wind-right">
        <div class="prm-curtain-ripple" />
        <div class="prm-curtain-sheen" />
        <div class="prm-curtain-hem" />
      </div>
    </div>

    <!-- Center Premiere Title & Controls (Single SEO H1 always in static HTML) -->
    <div class="prm-center" :style="centerStyle">
      <div class="prm-kicker">2027 AIRPORT RANKING PREMIERE</div>
      <div class="prm-year ed-num" aria-hidden="true">2027</div>
      <h1 class="prm-h1">2027机场推荐</h1>
      <p class="prm-sub">2027年度机场推荐排行榜 · 全年评测与选购指南</p>
      <p class="prm-meta">2026全年资料整理 · 12家品牌档案 · 透明披露与核验记录</p>

      <div class="prm-actions">
        <button type="button" class="prm-open-btn" @click="startAutoOpen">
          <span>开启2027年度榜单</span>
        </button>

        <div class="prm-scroll-cue" aria-hidden="true">
          <span class="prm-mouse"><span class="prm-wheel-dot" /></span>
          <span>向下滚动滚轮拉开幕布</span>
          <em class="ed-num">{{ Math.round(openProgress * 100) }}%</em>
        </div>

        <button type="button" class="prm-skip-btn" @click="skipPremiere">
          跳过动画直接浏览 →
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.prm-root {
  position: fixed;
  inset: 0;
  z-index: 2000;
  height: 100svh;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1400px;
  transition: opacity 0.45s ease, visibility 0.45s ease;
}

.prm-root.is-done {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.prm-root.is-auto {
  pointer-events: none;
}

/* Backdrop & Spotlight */
.prm-backdrop {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 70% 60% at 50% 42%, #112957 0%, #07132c 52%, #020611 100%);
  pointer-events: none;
}

.prm-spotlight {
  position: absolute;
  inset: -12% 10% 0;
  background: radial-gradient(ellipse 52% 68% at 50% 18%, rgba(168, 204, 255, 0.34) 0%, rgba(79, 133, 250, 0.14) 38%, transparent 72%);
  filter: blur(20px);
  animation: prmSpotPulse 5.2s ease-in-out infinite;
}

@keyframes prmSpotPulse {
  0%, 100% { opacity: 0.72; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.06); }
}

.prm-light-slit {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(180deg, rgba(219, 234, 254, 0.65) 0%, rgba(147, 197, 253, 0.42) 55%, rgba(219, 234, 254, 0.15) 100%);
  box-shadow: 0 0 80px 28px rgba(96, 165, 250, 0.32);
  pointer-events: none;
}

/* Floating dust particles */
.prm-particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.prm-dust {
  position: absolute;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: rgba(219, 234, 254, 0.75);
  box-shadow: 0 0 10px rgba(147, 197, 253, 0.7);
  animation: prmFloat 8s ease-in-out infinite;
}

.d-1  { left: 14%; top: 22%; animation-delay: 0s; opacity: 0.45; }
.d-2  { left: 26%; top: 64%; animation-delay: 1.2s; opacity: 0.35; }
.d-3  { left: 38%; top: 30%; animation-delay: 2.4s; opacity: 0.55; }
.d-4  { left: 48%; top: 18%; animation-delay: 0.8s; opacity: 0.4; }
.d-5  { left: 61%; top: 28%; animation-delay: 1.9s; opacity: 0.6; }
.d-6  { left: 74%; top: 60%; animation-delay: 3.1s; opacity: 0.35; }
.d-7  { left: 86%; top: 24%; animation-delay: 1.5s; opacity: 0.5; }
.d-8  { left: 19%; top: 44%; animation-delay: 2.8s; opacity: 0.3; }
.d-9  { left: 33%; top: 76%; animation-delay: 0.5s; opacity: 0.42; }
.d-10 { left: 53%; top: 72%; animation-delay: 2.1s; opacity: 0.38; }
.d-11 { left: 69%; top: 42%; animation-delay: 0.9s; opacity: 0.48; }
.d-12 { left: 81%; top: 74%; animation-delay: 3.4s; opacity: 0.32; }
.d-13 { left: 44%; top: 52%; animation-delay: 1.7s; opacity: 0.5; }
.d-14 { left: 58%; top: 56%; animation-delay: 2.9s; opacity: 0.4; }

@keyframes prmFloat {
  0%, 100% { transform: translateY(0) translateX(0); }
  50% { transform: translateY(-24px) translateX(10px); }
}

.prm-floor {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 22vh;
  background: linear-gradient(180deg, transparent 0%, rgba(147, 197, 253, 0.09) 42%, rgba(3, 8, 22, 0.85) 100%);
  border-top: 1px solid rgba(191, 219, 254, 0.08);
}

/* =====================================================================
   Outer Track (Scroll-Driven Opening) + Inner Fabric (Continuous Wind!)
   ===================================================================== */
.prm-curtain-track {
  position: absolute;
  top: -3%;
  bottom: -3%;
  width: 52%;
  z-index: 4;
  transform-style: preserve-3d;
  will-change: transform;
  pointer-events: none;
}

.prm-left-track {
  left: -1%;
  transform-origin: left center;
}

.prm-right-track {
  right: -1%;
  transform-origin: right center;
}

.prm-curtain-fabric {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-image:
    repeating-linear-gradient(
      90deg,
      rgba(2, 6, 18, 0.82) 0px,
      rgba(16, 38, 86, 0.72) 20px,
      rgba(36, 72, 144, 0.54) 38px,
      rgba(10, 25, 58, 0.88) 58px,
      rgba(3, 8, 24, 0.94) 80px
    ),
    linear-gradient(180deg, #040b1d 0%, #0d224c 42%, #091839 76%, #020612 100%);
  background-size: 160px 100%, 100% 100%;
  box-shadow: inset 0 0 90px rgba(2, 6, 18, 0.72);
  will-change: transform, background-position;
}

.prm-left-track .prm-curtain-fabric {
  border-right: 1px solid rgba(191, 219, 254, 0.2);
}

.prm-right-track .prm-curtain-fabric {
  border-left: 1px solid rgba(191, 219, 254, 0.2);
}

/* Living Wind Sway & Fabric Billow */
.prm-wind-left {
  transform-origin: top left;
  animation: prmWindLeft 5.6s ease-in-out infinite, prmFoldDriftL 9.5s ease-in-out infinite;
}

.prm-wind-right {
  transform-origin: top right;
  animation: prmWindRight 6.4s ease-in-out infinite, prmFoldDriftR 10.5s ease-in-out infinite;
}

@keyframes prmWindLeft {
  0%, 100% { transform: skewX(0deg) scaleX(1); }
  28%      { transform: skewX(1.35deg) scaleX(1.018); }
  58%      { transform: skewX(-0.9deg) scaleX(0.994); }
  82%      { transform: skewX(0.75deg) scaleX(1.012); }
}

@keyframes prmWindRight {
  0%, 100% { transform: skewX(0deg) scaleX(1); }
  24%      { transform: skewX(-1.45deg) scaleX(1.02); }
  55%      { transform: skewX(0.85deg) scaleX(0.992); }
  80%      { transform: skewX(-0.7deg) scaleX(1.012); }
}

@keyframes prmFoldDriftL {
  0%, 100% { background-position: 0px 0, 0 0; }
  50%      { background-position: 26px 0, 0 0; }
}

@keyframes prmFoldDriftR {
  0%, 100% { background-position: 0px 0, 0 0; }
  50%      { background-position: -26px 0, 0 0; }
}

/* Moving vertical light ripple across folds */
.prm-curtain-ripple {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    transparent 0%,
    transparent 34%,
    rgba(191, 219, 254, 0.14) 48%,
    rgba(96, 165, 250, 0.08) 56%,
    transparent 70%,
    transparent 100%
  );
  background-size: 240% 100%;
  animation: prmRippleWave 6.8s ease-in-out infinite;
}

.prm-wind-right .prm-curtain-ripple {
  animation-delay: -2.4s;
  animation-direction: reverse;
}

@keyframes prmRippleWave {
  0%   { background-position: 120% 0; }
  50%  { background-position: -20% 0; }
  100% { background-position: 120% 0; }
}

.prm-curtain-sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(191, 219, 254, 0.09) 0%, transparent 28%, rgba(96, 165, 250, 0.05) 62%, rgba(2, 6, 18, 0.45) 100%);
}

.prm-curtain-hem {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 16%;
  background: linear-gradient(180deg, transparent 0%, rgba(1, 4, 12, 0.78) 100%);
}

/* Center Title & Controls */
.prm-center {
  position: relative;
  z-index: 6;
  text-align: center;
  padding: 28px 24px;
  max-width: 780px;
  will-change: transform, opacity;
}

.prm-kicker {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: rgba(191, 219, 254, 0.88);
  margin-bottom: 18px;
}

.prm-year {
  font-size: clamp(4.2rem, 11vw, 8.2rem);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.04em;
  background: linear-gradient(180deg, #ffffff 10%, #bcd7ff 62%, #6898f7 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 12px 34px rgba(59, 130, 246, 0.38));
}

.prm-h1 {
  margin: 10px 0 18px;
  font-size: clamp(2.1rem, 5.2vw, 3.8rem);
  font-weight: 800;
  letter-spacing: 0.08em;
  line-height: 1.18;
  color: #ffffff;
  text-shadow: 0 8px 32px rgba(2, 6, 18, 0.65);
}

.prm-sub {
  margin: 0 0 8px;
  font-size: clamp(0.98rem, 1.8vw, 1.18rem);
  font-weight: 500;
  letter-spacing: 0.04em;
  color: rgba(226, 236, 252, 0.9);
}

.prm-meta {
  margin: 0 0 32px;
  font-size: 13px;
  color: rgba(186, 204, 232, 0.72);
  letter-spacing: 0.04em;
}

.prm-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.prm-open-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 36px;
  border-radius: 999px;
  border: 1px solid rgba(191, 219, 254, 0.42);
  background: linear-gradient(135deg, rgba(49, 95, 232, 0.92) 0%, rgba(29, 78, 216, 0.96) 100%);
  color: #ffffff;
  font-size: 15.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  cursor: pointer;
  box-shadow: 0 18px 42px -12px rgba(49, 95, 232, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.prm-open-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 24px 52px -12px rgba(59, 130, 246, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.45);
}

/* Scroll Wheel Cue */
.prm-scroll-cue {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  color: rgba(219, 234, 254, 0.86);
  letter-spacing: 0.05em;
}

.prm-scroll-cue em {
  font-style: normal;
  font-size: 11.5px;
  font-weight: 700;
  color: #93c5fd;
  background: rgba(59, 130, 246, 0.22);
  padding: 2px 8px;
  border-radius: 999px;
}

.prm-mouse {
  width: 20px;
  height: 30px;
  border-radius: 999px;
  border: 1.5px solid rgba(191, 219, 254, 0.65);
  display: inline-flex;
  justify-content: center;
  padding-top: 5px;
}

.prm-wheel-dot {
  width: 3px;
  height: 6px;
  border-radius: 2px;
  background: #bfdbfe;
  animation: prmWheelCue 1.7s ease-in-out infinite;
}

@keyframes prmWheelCue {
  0%   { opacity: 0.9; transform: translateY(0); }
  70%  { opacity: 0.2; transform: translateY(10px); }
  100% { opacity: 0; transform: translateY(10px); }
}

.prm-skip-btn {
  background: transparent;
  border: none;
  color: rgba(191, 219, 254, 0.72);
  font-size: 13px;
  cursor: pointer;
  padding: 4px 10px;
  transition: color 0.18s ease;
}

.prm-skip-btn:hover {
  color: #ffffff;
}

@media (prefers-reduced-motion: reduce) {
  .prm-root:not(.is-forced) {
    display: none !important;
  }
}
</style>
