<script setup lang="ts">
import { BRANDS, LEAD_BRAND } from '../../data/brands'

defineProps<{
  compact?: boolean
}>()

const hotBrands = BRANDS.slice(0, 5)
const hotArticles = [
  { title: '2027 机场选购指南：从零到下单', href: '/annual/2027-buying-guide' },
  { title: 'IPLC 与 IEPL 专线区别拆解', href: '/technology/iplc-vs-iepl' },
  { title: '流量倍率解释与每 GB 成本', href: '/technology/traffic-multiplier' },
  { title: 'Clash Verge Rev 基础教程', href: '/tutorials/clash-verge-rev-guide' }
]
const latestUpdates = [
  { date: '12-21', text: '12 家品牌档案建档完成，标明待核验项', href: '/brands/' },
  { date: '12-21', text: 'EdgeNova 双档公开套餐条件拆解上线', href: '/brands/edgenova' },
  { date: '12-21', text: '10 款客户端与 8 款 AI 工具官方归档', href: '/clients/' }
]
const relatedTopics = [
  { label: '高性价比榜', href: '/ranking/value/' },
  { label: '稳定性榜', href: '/ranking/stability/' },
  { label: '新手推荐榜', href: '/ranking/beginner/' },
  { label: '每GB测算器', href: '/pricing/cost-per-gb' },
  { label: 'AI工具中心', href: '/ai/' },
  { label: 'FAQ问题库', href: '/faq/' }
]
</script>

<template>
  <aside class="prail-wrap" aria-label="右侧推荐与快捷信息栏">
    <div class="prail-sticky">
      <!-- Module 1: EdgeNova Priority Sponsored Card -->
      <section class="prail-card is-lead">
        <div class="prail-lead-kicker">
          <span>唯一重点商业主推</span>
          <span class="ed-tag ed-tag-brand">sponsored</span>
        </div>
        <div class="prail-lead-brand">
          <img :src="LEAD_BRAND.logo" :alt="`${LEAD_BRAND.name} 官方标志`" width="42" height="42" />
          <div>
            <strong>{{ LEAD_BRAND.name }} {{ LEAD_BRAND.englishName }}</strong>
            <span>2027 年度重点观察品牌</span>
          </div>
        </div>
        <p class="prail-lead-desc">
          具备低门槛体验月付与轻量年付双档结构。具体 IPLC/IEPL 线路参数待公开核验，建议先月付体验确认本地网络匹配度。
        </p>

        <div class="prail-plans">
          <div class="prail-plan-row">
            <span>限时体验月付</span>
            <strong class="ed-num">15元/月</strong>
          </div>
          <div class="prail-plan-row is-accent">
            <span>年付45GB（券后折算）</span>
            <strong class="ed-num">≈5.9元/月</strong>
          </div>
        </div>
        <p class="prail-note">
          注：折算月价非月付原价，须满足年付+优惠券条件（优惠码未提供，以官网结算为准）。
        </p>

        <div class="prail-actions">
          <a
            :href="LEAD_BRAND.officialRegisterUrl"
            target="_blank"
            rel="sponsored noopener noreferrer"
            class="ed-action ed-action-primary prail-btn"
          >官方注册入口 ↗</a>
          <a href="/brands/edgenova" class="ed-action ed-action-outline prail-btn">档案详情</a>
        </div>
      </section>

      <!-- Module 2: 2027 Ranking Quick Shortcuts -->
      <section v-if="!compact" class="prail-card">
        <h3 class="prail-title">2027 排行榜快捷入口</h3>
        <div class="prail-quick-links">
          <a href="/ranking/2027/"><span>2027 综合总榜</span><span>→</span></a>
          <a href="/ranking/value/"><span>高性价比榜</span><span>→</span></a>
          <a href="/ranking/stability/"><span>稳定性观察榜</span><span>→</span></a>
          <a href="/ranking/beginner/"><span>新手入门推荐榜</span><span>→</span></a>
        </div>
      </section>

      <!-- Module 3: Hot Brand Archives -->
      <section class="prail-card">
        <h3 class="prail-title">热门品牌档案</h3>
        <div class="prail-brands">
          <a v-for="b in hotBrands" :key="b.id" :href="`/brands/${b.id}`" class="prail-brand-row">
            <span class="prail-num ed-num">0{{ b.rank }}</span>
            <img :src="b.logo" :alt="b.name" width="26" height="26" loading="lazy" />
            <span class="prail-bname">{{ b.name }}</span>
            <em class="ed-caption">{{ b.tier }}级</em>
          </a>
        </div>
      </section>

      <!-- Module 4: Hot Articles -->
      <section v-if="!compact" class="prail-card">
        <h3 class="prail-title">热门文章</h3>
        <ul class="prail-list">
          <li v-for="a in hotArticles" :key="a.href">
            <a :href="a.href">{{ a.title }}</a>
          </li>
        </ul>
      </section>

      <!-- Module 5: Latest Updates -->
      <section v-if="!compact" class="prail-card">
        <h3 class="prail-title">最新更新</h3>
        <ul class="prail-updates">
          <li v-for="u in latestUpdates" :key="u.text">
            <time class="ed-num">{{ u.date }}</time>
            <a :href="u.href">{{ u.text }}</a>
          </li>
        </ul>
      </section>

      <!-- Module 6: Related Topics -->
      <section class="prail-card">
        <h3 class="prail-title">相关专题</h3>
        <div class="prail-tags">
          <a v-for="t in relatedTopics" :key="t.href" :href="t.href" class="prail-tag">{{ t.label }}</a>
        </div>
      </section>
    </div>
  </aside>
</template>

<style scoped>
.prail-wrap {
  min-width: 0;
  align-self: stretch;
}

.prail-sticky {
  position: sticky;
  top: 86px;
  display: grid;
  gap: 14px;
}

@media (max-width: 1024px) {
  .prail-sticky {
    position: static;
  }
}

.prail-card {
  background: var(--ed-bg-pure);
  border-radius: 18px;
  padding: 16px;
  box-shadow: var(--ed-shadow-sm);
}

.prail-card.is-lead {
  background: linear-gradient(155deg, #ffffff 0%, #eaf2ff 100%);
  box-shadow: var(--ed-shadow-md);
}

.prail-lead-kicker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10.5px;
  font-weight: 750;
  color: var(--ed-brand);
  letter-spacing: 0.04em;
  margin-bottom: 10px;
}

.prail-lead-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.prail-lead-brand img {
  width: 42px;
  height: 42px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 11px;
  flex-shrink: 0;
}

.prail-lead-brand strong {
  display: block;
  font-size: 14.5px;
  font-weight: 800;
  color: var(--ed-ink);
}

.prail-lead-brand span {
  display: block;
  font-size: 11.5px;
  color: var(--ed-muted);
}

.prail-lead-desc {
  font-size: 12.2px;
  line-height: 1.58;
  color: var(--ed-ink-soft);
  margin: 0 0 10px;
}

.prail-plans {
  display: grid;
  gap: 6px;
  margin-bottom: 8px;
}

.prail-plan-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 10px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.85);
  font-size: 12px;
  color: var(--ed-ink-soft);
}

.prail-plan-row strong {
  font-size: 13px;
  color: var(--ed-ink);
}

.prail-plan-row.is-accent strong {
  color: var(--ed-brand);
}

.prail-note {
  font-size: 11px;
  line-height: 1.48;
  color: var(--ed-muted);
  margin: 0 0 12px;
}

.prail-actions {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 8px;
}

.prail-btn {
  height: 34px !important;
  padding: 0 10px !important;
  font-size: 12px !important;
}

.prail-title {
  font-size: 13px;
  font-weight: 800;
  color: var(--ed-ink);
  margin: 0 0 10px;
}

.prail-quick-links {
  display: grid;
  gap: 6px;
}

.prail-quick-links a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 7px 10px;
  border-radius: 10px;
  background: var(--ed-bg-main);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ed-ink-soft);
  text-decoration: none;
}

.prail-quick-links a:hover {
  background: var(--ed-ice-soft);
  color: var(--ed-brand);
}

.prail-brands {
  display: grid;
  gap: 7px;
}

.prail-brand-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 6px;
  border-radius: 10px;
  text-decoration: none;
  color: var(--ed-ink);
  font-size: 13px;
  font-weight: 650;
}

.prail-brand-row:hover {
  background: var(--ed-bg-soft);
}

.prail-num {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ed-brand);
  width: 18px;
}

.prail-brand-row img {
  width: 26px;
  height: 26px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 7px;
}

.prail-bname {
  flex: 1;
  min-width: 0;
}

.prail-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 8px;
}

.prail-list a {
  font-size: 12.5px;
  line-height: 1.48;
  color: var(--ed-ink-soft);
  text-decoration: none;
}

.prail-list a:hover {
  color: var(--ed-brand);
}

.prail-updates {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 8px;
}

.prail-updates li {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 12px;
  line-height: 1.45;
}

.prail-updates time {
  color: var(--ed-brand);
  font-weight: 700;
  flex-shrink: 0;
}

.prail-updates a {
  color: var(--ed-ink-soft);
  text-decoration: none;
}

.prail-updates a:hover {
  color: var(--ed-brand);
}

.prail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.prail-tag {
  padding: 5px 10px;
  border-radius: 999px;
  background: var(--ed-bg-soft);
  color: var(--ed-ink-soft);
  font-size: 11.5px;
  font-weight: 600;
  text-decoration: none;
}

.prail-tag:hover {
  background: var(--ed-ice);
  color: var(--ed-brand);
}
</style>
