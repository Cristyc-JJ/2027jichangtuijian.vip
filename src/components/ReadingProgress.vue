<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const progress = ref(0)
const showTop = ref(false)

function update() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  progress.value = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100))
  showTop.value = scrollTop > 480
}

function goTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<template>
  <div class="ed-reading-ui">
    <div class="ed-progress-track" aria-hidden="true">
      <div class="ed-progress-bar" :style="{ width: `${progress}%` }" />
    </div>
    <button
      v-if="showTop"
      type="button"
      class="ed-back-top"
      aria-label="返回顶部"
      @click="goTop"
    >
      ↑
    </button>
  </div>
</template>

<style>
.ed-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 3px;
  z-index: 9999;
  background: rgba(49, 95, 232, 0.10);
  pointer-events: none;
}

.ed-progress-bar {
  display: block;
  height: 3px;
  min-width: 2px;
  background: linear-gradient(90deg, #315fe8, #6e95f5);
  transition: width 0.08s linear;
}

.ed-back-top {
  position: fixed;
  right: 22px;
  bottom: 24px;
  z-index: 900;
  width: 42px;
  height: 42px;
  border-radius: 999px;
  border: 1px solid rgba(23, 32, 51, 0.1);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  color: #172033;
  font-size: 16px;
  font-weight: 700;
  box-shadow: 0 10px 26px -12px rgba(23, 32, 51, 0.22);
  cursor: pointer;
  transition: transform 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}

.ed-back-top:hover {
  transform: translateY(-2px);
  color: #315fe8;
  border-color: #315fe8;
}
</style>
