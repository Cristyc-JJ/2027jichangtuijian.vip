<script setup lang="ts">
import { CLIENTS, AI_TOOLS } from '../../data/tools'

defineProps<{ type: 'clients' | 'ai' }>()
</script>

<template>
  <div v-if="type === 'clients'" class="td-grid">
    <article v-for="c in CLIENTS" :key="c.id" class="td-card">
      <div class="td-head">
        <img v-if="c.logo" :src="c.logo" :alt="`${c.name} 官方图标`" width="46" height="46" loading="lazy" />
        <div v-else class="td-fallback">{{ c.name.slice(0, 2) }}</div>
        <div>
          <h3>{{ c.name }}</h3>
          <span class="obs-pill obs-pill-accent">{{ c.category }}</span>
        </div>
      </div>
      <p>{{ c.summary }}</p>
      <div class="td-meta">
        <span><strong>支持系统：</strong>{{ c.platforms.join(' / ') }}</span>
        <span><strong>核心：</strong>{{ c.core }}</span>
      </div>
      <div class="td-links">
        <a :href="c.tutorialHref" class="obs-btn obs-btn-ghost td-btn">详情与教程</a>
        <a :href="c.downloadUrl" target="_blank" rel="noopener noreferrer" class="obs-btn obs-btn-primary td-btn">官方发布页 ↗</a>
      </div>
    </article>
  </div>

  <div v-else class="td-grid">
    <article v-for="a in AI_TOOLS" :key="a.id" class="td-card">
      <div class="td-head">
        <img :src="a.logo" :alt="`${a.name} 图标`" width="40" height="40" loading="lazy" />
        <div>
          <h3>{{ a.name }}</h3>
          <span class="obs-pill obs-pill-accent">{{ a.vendor }}</span>
        </div>
      </div>
      <p>{{ a.summary }}</p>
      <div class="td-meta">
        <span><strong>定位：</strong>{{ a.category }}</span>
        <span><strong>网络提醒：</strong>{{ a.networkNote }}</span>
      </div>
      <div class="td-links">
        <a :href="a.guideHref" class="obs-btn obs-btn-ghost td-btn">网络指南</a>
        <a :href="a.officialUrl" target="_blank" rel="noopener noreferrer" class="obs-btn obs-btn-navy td-btn">访问官网 ↗</a>
      </div>
    </article>
  </div>
</template>

<style scoped>
.td-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin: 20px 0;
}

@media (max-width: 780px) {
  .td-grid {
    grid-template-columns: 1fr;
  }
}

.td-card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 18px;
  background: var(--obs-surface);
  border: 1px solid var(--obs-border-subtle);
  box-shadow: var(--obs-shadow-soft);
}

.td-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.td-head img {
  border-radius: 10px;
  object-fit: contain;
  flex-shrink: 0;
}

.td-fallback {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--obs-cobalt-50);
  color: var(--obs-cobalt-600);
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.td-head h3 {
  margin: 0 0 4px !important;
  font-size: 16.5px !important;
}

.td-card p {
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--obs-text-secondary);
  margin: 0 0 12px !important;
}

.td-meta {
  display: grid;
  gap: 6px;
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--obs-text-muted);
  margin-bottom: 14px;
  flex: 1;
}

.td-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.td-btn {
  padding: 8px 14px;
  font-size: 13px;
  border-radius: 10px;
}
</style>
