<script setup lang="ts">
import { computed } from 'vue'
import { BRAND_BY_ID } from '../../data/brands'

const props = defineProps<{ brandId: string }>()
const brand = computed(() => BRAND_BY_ID[props.brandId])
</script>

<template>
  <div v-if="brand" class="bah-card" :class="{ lead: brand.isCommercialLead }">
    <div class="bah-top">
      <img :src="brand.logo" :alt="`${brand.name} 官方标志`" width="68" height="68" />
      <div class="bah-info">
        <div class="bah-badges">
          <span class="obs-pill obs-pill-accent">总榜 #{{ brand.rank }} · {{ brand.tier }} 级</span>
          <span v-if="brand.isCommercialLead" class="obs-pill obs-pill-sponsored">本站唯一重点商业主推</span>
          <span v-else class="obs-pill obs-pill-pending">常规建档 · 含待核验字段</span>
        </div>
        <h2>{{ brand.name }} <span v-if="brand.englishName">{{ brand.englishName }}</span></h2>
        <p>{{ brand.tagline }}</p>
      </div>
      <div class="bah-cta">
        <a
          :href="brand.officialRegisterUrl"
          target="_blank"
          rel="sponsored noopener noreferrer"
          class="obs-btn obs-btn-primary"
        >前往官方注册入口 ↗</a>
        <a href="/brands/compare" class="obs-btn obs-btn-ghost">加入横向对比</a>
      </div>
    </div>

    <div class="bah-meta">
      <div><span>最后核验日期</span><strong class="obs-tabular">{{ brand.lastVerified }}</strong></div>
      <div><span>资料完整度</span><strong class="obs-tabular">{{ brand.dataCompleteness }}%</strong></div>
      <div><span>线路状态</span><strong>{{ brand.routeStatus }}</strong></div>
      <div><span>商业披露</span><strong>{{ brand.isCommercialLead ? '重点主推合作' : '推广参数已标注' }}</strong></div>
    </div>
  </div>
</template>

<style scoped>
.bah-card {
  padding: 24px;
  border-radius: 22px;
  background: var(--obs-bg-glacier);
  border: 1px solid var(--obs-border-hairline);
  margin: 12px 0 24px;
}

.bah-card.lead {
  background: linear-gradient(135deg, #f2f7ff 0%, #e8f1ff 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.bah-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

.bah-top img {
  width: 68px;
  height: 68px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 16px;
  flex-shrink: 0;
  background: #f1f5f9;
}

.bah-info {
  flex: 1;
  min-width: 220px;
}

.bah-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
}

.bah-info h2 {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 24px !important;
}

.bah-info h2 span {
  font-size: 16px;
  color: var(--obs-text-muted);
  font-weight: 600;
}

.bah-info p {
  margin: 6px 0 0 !important;
  font-size: 14px;
  color: var(--obs-text-secondary);
}

.bah-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.bah-meta {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid var(--obs-border-subtle);
}

@media (max-width: 720px) {
  .bah-meta {
    grid-template-columns: repeat(2, 1fr);
  }
}

.bah-meta span {
  display: block;
  font-size: 12px;
  color: var(--obs-text-muted);
}

.bah-meta strong {
  font-size: 13.5px;
  color: var(--obs-text-primary);
}
</style>
