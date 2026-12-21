<script setup lang="ts">
import { computed } from 'vue'
import { BRANDS } from '../../data/brands'

const props = defineProps<{
  mode?: 'all' | '2027' | '2026' | 'value' | 'stability' | 'beginner'
}>()

const rows = computed(() => {
  if (props.mode === 'value' || props.mode === 'beginner') {
    return [...BRANDS].sort((a, b) => (b.isCommercialLead ? 1 : 0) - (a.isCommercialLead ? 1 : 0) || b.dataCompleteness - a.dataCompleteness)
  }
  return BRANDS
})
</script>

<template>
  <div class="rt-wrap">
    <div v-for="b in rows" :key="b.id" class="rt-card" :class="{ lead: b.isCommercialLead }">
      <div class="rt-head">
        <div class="rt-num obs-tabular">{{ String(b.rank).padStart(2, '0') }}</div>
        <img :src="b.logo" :alt="`${b.name} Logo`" width="48" height="48" loading="lazy" />
        <div class="rt-title-col">
          <div class="rt-name-line">
            <a :href="`/brands/${b.id}`" class="rt-name">{{ b.name }}</a>
            <span v-if="b.englishName" class="rt-en">{{ b.englishName }}</span>
            <span class="obs-pill obs-pill-accent">{{ b.tier }} 级</span>
            <span v-if="b.isCommercialLead" class="obs-pill obs-pill-sponsored">商业主推</span>
          </div>
          <p class="rt-desc">{{ b.tagline }}</p>
        </div>
        <div class="rt-actions">
          <a :href="`/brands/${b.id}`" class="obs-btn obs-btn-ghost rt-btn">完整档案</a>
          <a
            :href="b.officialRegisterUrl"
            target="_blank"
            rel="sponsored noopener noreferrer"
            class="obs-btn rt-btn"
            :class="b.isCommercialLead ? 'obs-btn-primary' : 'obs-btn-navy'"
          >官方注册 ↗</a>
        </div>
      </div>

      <div class="rt-grid">
        <div>
          <span class="rt-lbl">套餐价格与周期</span>
          <strong v-if="b.id === 'edgenova'">体验月付 15元/月 · 年付优惠折算约5.9元/月（45GB/月，需券）</strong>
          <strong v-else>待核验</strong>
        </div>
        <div>
          <span class="rt-lbl">线路状态</span>
          <strong>{{ b.routeStatus }}</strong>
        </div>
        <div>
          <span class="rt-lbl">适用人群</span>
          <strong>{{ b.audience[0] }}</strong>
        </div>
        <div>
          <span class="rt-lbl">核验日期 / 完整度</span>
          <strong class="obs-tabular">{{ b.lastVerified }} · {{ b.dataCompleteness }}%</strong>
        </div>
      </div>
      <div class="rt-basis">推荐依据：{{ b.recommendationBasis }}</div>
    </div>
  </div>
</template>

<style scoped>
.rt-wrap {
  display: grid;
  gap: 16px;
  margin: 22px 0;
}

.rt-card {
  padding: 20px;
  border-radius: 18px;
  background: var(--obs-surface);
  border: 1px solid var(--obs-border-subtle);
  box-shadow: var(--obs-shadow-soft);
}

.rt-card.lead {
  border-color: rgba(29, 94, 240, 0.35);
}

.rt-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.rt-num {
  font-size: 26px;
  font-weight: 850;
  color: var(--obs-cobalt-500);
  min-width: 38px;
}

.rt-head img {
  width: 48px;
  height: 48px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 12px;
  flex-shrink: 0;
}

.rt-title-col {
  flex: 1;
  min-width: 220px;
}

.rt-name-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.rt-name {
  font-size: 17px;
  font-weight: 800;
  color: var(--obs-text-primary);
  text-decoration: none;
}

.rt-en {
  font-size: 12.5px;
  color: var(--obs-text-muted);
}

.rt-desc {
  margin: 4px 0 0;
  font-size: 13.5px;
  color: var(--obs-text-secondary);
}

.rt-actions {
  display: flex;
  gap: 8px;
}

.rt-btn {
  padding: 8px 14px;
  font-size: 13px;
  border-radius: 10px;
}

.rt-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--obs-border-subtle);
}

@media (max-width: 820px) {
  .rt-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .rt-grid {
    grid-template-columns: 1fr;
  }
}

.rt-lbl {
  display: block;
  font-size: 11.5px;
  color: var(--obs-text-muted);
  margin-bottom: 3px;
}

.rt-grid strong {
  font-size: 13px;
  color: var(--obs-text-primary);
}

.rt-basis {
  margin-top: 12px;
  font-size: 12.5px;
  color: var(--obs-text-muted);
}
</style>
