<script setup lang="ts">
import { ref } from 'vue'

interface NavGroup {
  id: string
  title: string
  links: { label: string; href: string; badge?: string }[]
}

const groups: NavGroup[] = [
  {
    id: 'annual',
    title: '年度机场推荐',
    links: [
      { label: '2027机场推荐总览', href: '/ranking/' },
      { label: '2027年度排行榜', href: '/ranking/2027/', badge: '主榜' },
      { label: '2026年度总结', href: '/annual/2026-summary' },
      { label: '2027选购前瞻', href: '/annual/2027-outlook' }
    ]
  },
  {
    id: 'brands',
    title: '品牌数据库',
    links: [
      { label: '12家机场品牌档案', href: '/brands/' },
      { label: '边缘节点重点推荐', href: '/brands/edgenova', badge: '主推' },
      { label: '品牌横向比较', href: '/brands/compare' }
    ]
  },
  {
    id: 'pricing',
    title: '套餐数据库',
    links: [
      { label: '月付套餐', href: '/pricing/monthly-plans' },
      { label: '年付套餐', href: '/pricing/annual-plans' },
      { label: '流量套餐', href: '/pricing/traffic-comparison' },
      { label: '性价比比较', href: '/pricing/cost-per-gb' }
    ]
  },
  {
    id: 'knowledge',
    title: '知识中心',
    links: [
      { label: '技术科普', href: '/technology/' },
      { label: '客户端中心', href: '/clients/' },
      { label: 'AI工具库', href: '/ai/' },
      { label: '机场购买指南', href: '/annual/2027-buying-guide' },
      { label: '故障排查', href: '/tutorials/troubleshooting-connection' },
      { label: 'FAQ问题库', href: '/faq/' }
    ]
  }
]

const expanded = ref<Record<string, boolean>>({
  annual: true,
  brands: true,
  pricing: true,
  knowledge: true
})

const mobileOpen = ref(false)

function toggleGroup(id: string) {
  expanded.value[id] = !expanded.value[id]
}
</script>

<template>
  <aside class="pnav-wrap" aria-label="全站栏目导航">
    <button
      type="button"
      class="pnav-mobile-toggle"
      :aria-expanded="mobileOpen"
      @click="mobileOpen = !mobileOpen"
    >
      <span>全站栏目导航</span>
      <span>{{ mobileOpen ? '收起 ▲' : '展开 ▼' }}</span>
    </button>

    <div class="pnav-inner" :class="{ open: mobileOpen }">
      <div class="pnav-head">
        <span class="ed-kicker">DIRECTORY</span>
        <span class="pnav-head-sub">2027 门户导航</span>
      </div>

      <div v-for="g in groups" :key="g.id" class="pnav-group">
        <button
          type="button"
          class="pnav-group-btn"
          :aria-expanded="expanded[g.id]"
          @click="toggleGroup(g.id)"
        >
          <strong>{{ g.title }}</strong>
          <span class="pnav-chevron">{{ expanded[g.id] ? '−' : '+' }}</span>
        </button>
        <ul v-show="expanded[g.id]" class="pnav-list">
          <li v-for="link in g.links" :key="link.href">
            <a
              :href="link.href"
              :class="{ active: link.href === '/ranking/2027/' }"
              @click="mobileOpen = false"
            >
              <span>{{ link.label }}</span>
              <em v-if="link.badge" class="pnav-badge">{{ link.badge }}</em>
            </a>
          </li>
        </ul>
      </div>

      <div class="pnav-foot">
        <a href="/methodology">评分规则与商业披露 →</a>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.pnav-wrap {
  min-width: 0;
  align-self: stretch;
}

.pnav-mobile-toggle {
  display: none;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--ed-bg-pure);
  border: 1px solid var(--ed-rule);
  color: var(--ed-ink);
  font-size: 13.5px;
  font-weight: 700;
  cursor: pointer;
}

.pnav-inner {
  position: sticky;
  top: 86px;
  max-height: calc(100vh - 104px);
  overflow-y: auto;
  background: var(--ed-bg-pure);
  border-radius: 20px;
  padding: 18px 14px;
  box-shadow: var(--ed-shadow-sm);
}

.pnav-head {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 2px 8px 12px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--ed-rule);
}

.pnav-head-sub {
  font-size: 12px;
  color: var(--ed-muted);
}

.pnav-group {
  margin-bottom: 10px;
}

.pnav-group-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 8px;
  border: none;
  background: transparent;
  color: var(--ed-ink);
  font-size: 13px;
  cursor: pointer;
}

.pnav-group-btn strong {
  font-weight: 750;
}

.pnav-chevron {
  font-size: 14px;
  color: var(--ed-muted);
}

.pnav-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 2px;
}

.pnav-list a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 10px;
  border-radius: 10px;
  font-size: 13px;
  color: var(--ed-ink-soft);
  text-decoration: none;
  transition: background 0.16s ease, color 0.16s ease;
}

.pnav-list a:hover {
  background: var(--ed-bg-soft);
  color: var(--ed-brand);
}

.pnav-list a.active {
  background: var(--ed-ice-soft);
  color: var(--ed-brand);
  font-weight: 650;
}

.pnav-badge {
  font-style: normal;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--ed-ice);
  color: var(--ed-brand);
}

.pnav-foot {
  margin-top: 12px;
  padding: 12px 8px 2px;
  border-top: 1px solid var(--ed-rule);
}

.pnav-foot a {
  font-size: 12px;
  font-weight: 650;
  color: var(--ed-muted);
  text-decoration: none;
}

.pnav-foot a:hover {
  color: var(--ed-brand);
}

@media (max-width: 1180px) {
  .pnav-mobile-toggle {
    display: flex;
  }
  .pnav-inner {
    display: none;
    position: static;
    max-height: none;
    margin-top: 10px;
  }
  .pnav-inner.open {
    display: block;
  }
}
</style>
