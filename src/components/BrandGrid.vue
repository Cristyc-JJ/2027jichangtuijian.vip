<script setup lang="ts">
import { BRANDS } from '../../data/brands'
</script>

<template>
  <div class="bg-grid">
    <a v-for="b in BRANDS" :key="b.id" :href="`/brands/${b.id}`" class="bg-card" :class="{ lead: b.isCommercialLead }">
      <div class="bg-head">
        <img :src="b.logo" :alt="`${b.name} Logo`" width="46" height="46" loading="lazy" />
        <div>
          <div class="bg-name">{{ b.name }} <span v-if="b.englishName">{{ b.englishName }}</span></div>
          <div class="bg-sub">总榜 #{{ b.rank }} · {{ b.tier }} 级 · 完整度 {{ b.dataCompleteness }}%</div>
        </div>
      </div>
      <p>{{ b.tagline }}</p>
      <div class="bg-foot">
        <span class="obs-pill" :class="b.isCommercialLead ? 'obs-pill-sponsored' : 'obs-pill-pending'">
          {{ b.isCommercialLead ? '重点商业主推' : '待核验套餐' }}
        </span>
        <span class="bg-go">查看档案 →</span>
      </div>
    </a>
  </div>
</template>

<style scoped>
.bg-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 20px 0;
}

@media (max-width: 960px) {
  .bg-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 580px) {
  .bg-grid {
    grid-template-columns: 1fr;
  }
}

.bg-card {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 18px;
  background: var(--obs-surface);
  border: 1px solid var(--obs-border-subtle);
  box-shadow: var(--obs-shadow-soft);
  text-decoration: none;
  transition: transform 0.18s ease;
}

.bg-card:hover {
  transform: translateY(-2px);
}

.bg-card.lead {
  border-color: rgba(29, 94, 240, 0.35);
}

.bg-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.bg-head img {
  width: 46px;
  height: 46px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 12px;
  flex-shrink: 0;
}

.bg-name {
  font-size: 16px;
  font-weight: 800;
  color: var(--obs-text-primary);
}

.bg-name span {
  font-size: 12.5px;
  color: var(--obs-text-muted);
  font-weight: 600;
}

.bg-sub {
  font-size: 12px;
  color: var(--obs-text-muted);
}

.bg-card p {
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--obs-text-secondary);
  margin: 0 0 14px !important;
  flex: 1;
}

.bg-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.bg-go {
  font-size: 13px;
  font-weight: 700;
  color: var(--obs-cobalt-500);
}
</style>
