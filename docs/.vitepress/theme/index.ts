import { h } from 'vue'
import type { EnhanceAppContext } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import '../../../src/styles/tokens.css'
import '../../../src/styles/typography.css'
import '../../../src/styles/layout.css'
import '../../../src/styles/article.css'
import '../../../src/styles/motion.css'
import PortalHome from '../../../src/components/PortalHome.vue'
import RankingTable from '../../../src/components/RankingTable.vue'
import BrandArchiveHeader from '../../../src/components/BrandArchiveHeader.vue'
import BrandCompare from '../../../src/components/BrandCompare.vue'
import BrandGrid from '../../../src/components/BrandGrid.vue'
import CostCalculator from '../../../src/components/CostCalculator.vue'
import ToolDirectory from '../../../src/components/ToolDirectory.vue'
import SearchModal from '../../../src/components/SearchModal.vue'
import SiteFooter from '../../../src/components/SiteFooter.vue'
import ReadingProgress from '../../../src/components/ReadingProgress.vue'
import PortalRightRail from '../../../src/components/PortalRightRail.vue'
import FaqExplorer from '../../../src/components/FaqExplorer.vue'
import { EDGENOVA_REGISTER_URLS } from '../../../data/brands'

function setupEdgeNovaRandomRedirect() {
  if (typeof window === 'undefined' || (window as any).__edgenovaRandomBound) return
  ;(window as any).__edgenovaRandomBound = true

  const randomizeAnchor = (event: Event) => {
    const target = event.target as Element | null
    const anchor = target?.closest?.('a[href*="edgenovaaff.cc"]') as HTMLAnchorElement | null
    if (!anchor) return
    const nextUrl = EDGENOVA_REGISTER_URLS[Math.floor(Math.random() * EDGENOVA_REGISTER_URLS.length)]
    anchor.href = nextUrl
  }

  document.addEventListener('click', randomizeAnchor, true)
  document.addEventListener('auxclick', randomizeAnchor, true)
  document.addEventListener('contextmenu', randomizeAnchor, true)
}

function formatDate(raw: unknown): string {
  if (!raw) return '2026-12-21'
  return typeof raw === 'string' ? raw.slice(0, 10) : new Date(raw as any).toISOString().slice(0, 10)
}

export default {
  extends: DefaultTheme,
  Layout: () => {
    const { frontmatter, page } = useData()
    return h(DefaultTheme.Layout, null, {
      'layout-top': () => h(ReadingProgress),
      'nav-bar-content-after': () => h(SearchModal),
      'doc-before': () => {
        if (frontmatter.value.layout === 'home') return null
        const updated = formatDate(frontmatter.value.lastVerified)
        const category = frontmatter.value.category || '专题资料'
        const sectionSlug = page.value.relativePath.split('/')[0]
        const sectionMap: Record<string, string> = {
          ranking: '排行榜',
          brands: '品牌档案',
          pricing: '套餐数据库',
          annual: '年度专题',
          technology: '技术科普',
          clients: '客户端中心',
          ai: 'AI工具中心',
          tutorials: '使用教程',
          faq: '常见问题'
        }
        const sectionLabel = sectionMap[sectionSlug] || category
        const sectionHref = sectionMap[sectionSlug] ? `/${sectionSlug}/` : '/'

        return h('div', { class: 'ed-doc-header' }, [
          h('nav', { class: 'ed-breadcrumb', 'aria-label': '面包屑导航' }, [
            h('a', { href: '/' }, '首页'),
            h('span', '/'),
            h('a', { href: sectionHref }, sectionLabel),
            h('span', '/'),
            h('span', frontmatter.value.title ? String(frontmatter.value.title).split('：')[0] : category)
          ]),
          h('div', { class: 'ed-doc-meta-items' }, [
            h('span', { class: 'ed-tag ed-tag-brand' }, category),
            h('span', { class: 'ed-num' }, `核验：${updated}`)
          ])
        ])
      },
      'aside-outline-after': () => {
        if (frontmatter.value.layout === 'home') return null
        return h('div', { style: 'margin-top: 18px;' }, [h(PortalRightRail, { compact: true })])
      },
      'layout-bottom': () => h(SiteFooter)
    })
  },
  enhanceApp({ app }: EnhanceAppContext) {
    app.component('PortalHome', PortalHome)
    app.component('RankingTable', RankingTable)
    app.component('BrandArchiveHeader', BrandArchiveHeader)
    app.component('BrandCompare', BrandCompare)
    app.component('BrandGrid', BrandGrid)
    app.component('CostCalculator', CostCalculator)
    app.component('ToolDirectory', ToolDirectory)
    app.component('FaqExplorer', FaqExplorer)
    setupEdgeNovaRandomRedirect()
  }
}
