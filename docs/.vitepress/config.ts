import { defineConfig } from 'vitepress'
import { SITE_CONFIG, PRIMARY_NAV } from '../../data/site'
import { BRANDS } from '../../data/brands'
import { HOME_FAQS } from '../../data/faq'

function toCanonical(relativePath: string): string {
  const clean = relativePath
    .replace(/\\/g, '/')
    .replace(/index\.md$/, '')
    .replace(/\.md$/, '.html')
  return `${SITE_CONFIG.url}/${clean}`
}

export default defineConfig({
  lang: 'zh-CN',
  title: `${SITE_CONFIG.brandName} - 2027年度机场推荐排行榜与评测研究中心`,
  titleTemplate: `:title | ${SITE_CONFIG.brandName}`,
  description: SITE_CONFIG.description,
  vite: {
    publicDir: '../public'
  },
  lastUpdated: false,
  cleanUrls: false,
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0B1F3A' }],
    ['meta', { name: 'author', content: SITE_CONFIG.brandName }],
    ['meta', { property: 'og:site_name', content: SITE_CONFIG.brandName }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  markdown: {
    lineNumbers: false
  },
  transformPageData(pageData) {
    const canonical = toCanonical(pageData.relativePath)
    const isHome = pageData.frontmatter.layout === 'home'
    const pageTitle = pageData.title || SITE_CONFIG.brandName
    const pageDesc = pageData.frontmatter.description || SITE_CONFIG.description

    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:type', content: isHome ? 'website' : 'article' }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['meta', { property: 'og:url', content: canonical }]
    )

    const graph: any[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_CONFIG.url}/#organization`,
        name: SITE_CONFIG.brandName,
        alternateName: SITE_CONFIG.brandEn,
        url: SITE_CONFIG.url,
        logo: `${SITE_CONFIG.url}/brand-mark.svg`
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.url}/#website`,
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.url,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_CONFIG.url}/#organization` }
      }
    ]

    if (isHome) {
      graph.push({
        '@type': 'ItemList',
        name: '2027年度机场推荐排行榜',
        itemListElement: BRANDS.map((b) => ({
          '@type': 'ListItem',
          position: b.rank,
          name: b.name,
          url: `${SITE_CONFIG.url}/brands/${b.id}.html`
        }))
      })
      graph.push({
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      })
    } else {
      const segs = pageData.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '').split('/').filter(Boolean)
      const items = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_CONFIG.url}/` }
      ]
      let acc = ''
      segs.forEach((s, idx) => {
        acc += `/${s}`
        items.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segs.length - 1 ? pageTitle : s,
          item: `${SITE_CONFIG.url}${acc}${idx === segs.length - 1 ? '.html' : '/'}`
        })
      })
      graph.push({ '@type': 'BreadcrumbList', itemListElement: items })
      graph.push({
        '@type': 'Article',
        headline: pageTitle,
        description: pageDesc,
        mainEntityOfPage: canonical,
        datePublished: pageData.frontmatter.datePublished || '2026-12-21',
        dateModified: pageData.frontmatter.lastVerified || '2026-12-21',
        author: { '@id': `${SITE_CONFIG.url}/#organization` },
        publisher: { '@id': `${SITE_CONFIG.url}/#organization` },
        image: `${SITE_CONFIG.url}/brand-mark.svg`
      })
    }

    pageData.frontmatter.head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    ])
  },
  themeConfig: {
    logo: { src: '/brand-mark.svg', alt: '2027机场推荐标志' },
    siteTitle: SITE_CONFIG.brandName,
    nav: PRIMARY_NAV.map((item) => ({ text: item.label, link: item.href })),
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '外观切换',
    sidebarMenuLabel: '栏目导航',
    returnToTopLabel: '返回顶部',
    sidebar: {
      '/ranking/': [
        {
          text: '排行榜系统',
          items: [
            { text: '排行榜总览', link: '/ranking/' },
            { text: '2027年度机场推荐榜', link: '/ranking/2027/' },
            { text: '2026年度回顾榜', link: '/ranking/2026/' },
            { text: '高性价比推荐榜', link: '/ranking/value/' },
            { text: '稳定性筛选榜', link: '/ranking/stability/' },
            { text: '新手入门推荐榜', link: '/ranking/beginner/' }
          ]
        }
      ],
      '/brands/': [
        {
          text: '12家品牌档案库',
          items: [
            { text: '全部品牌总览', link: '/brands/' },
            { text: '品牌横向对比工具', link: '/brands/compare' },
            ...BRANDS.map((b) => ({
              text: `${String(b.rank).padStart(2, '0')} ${b.name}${b.isCommercialLead ? ' ★' : ''}`,
              link: `/brands/${b.id}`
            }))
          ]
        }
      ],
      '/pricing/': [
        {
          text: '套餐价格数据库',
          items: [
            { text: '价格数据库总览', link: '/pricing/' },
            { text: '每GB成本测算器', link: '/pricing/cost-per-gb' },
            { text: '月付机场套餐', link: '/pricing/monthly-plans' },
            { text: '季付机场套餐', link: '/pricing/quarterly-plans' },
            { text: '年付机场套餐', link: '/pricing/annual-plans' },
            { text: '优惠券与条款说明', link: '/pricing/coupons-and-terms' },
            { text: '流量套餐对比指南', link: '/pricing/traffic-comparison' }
          ]
        }
      ],
      '/annual/': [
        {
          text: '年度专题研究（核心）',
          items: [
            { text: '年度专题总览', link: '/annual/' },
            { text: '2026年度机场总结', link: '/annual/2026-summary' },
            { text: '2026评测回顾', link: '/annual/2026-review' },
            { text: '2027机场推荐前瞻', link: '/annual/2027-outlook' },
            { text: '2027机场选购指南', link: '/annual/2027-buying-guide' },
            { text: '2027价格趋势分析', link: '/annual/2027-price-trends' }
          ]
        },
        {
          text: '2027机场推荐深度专题（15篇）',
          items: [
            { text: '终极全景指南', link: '/annual/2027-airport-complete-guide' },
            { text: '排行榜评分方法论', link: '/annual/2027-airport-ranking-methodology' },
            { text: '便宜机场与预算分层', link: '/annual/2027-budget-airport-strategy' },
            { text: '高性价比深度研究', link: '/annual/2027-value-airport-analysis' },
            { text: '稳定机场评估框架', link: '/annual/2027-stable-airport-framework' },
            { text: '新手机场入门路线', link: '/annual/2027-beginner-airport-roadmap' },
            { text: '长期使用风控原则', link: '/annual/2027-longterm-airport-risk-control' },
            { text: 'AI办公网络选型', link: '/annual/2027-ai-workflow-airport-guide' },
            { text: '开发者选型指南', link: '/annual/2027-developer-airport-selection' },
            { text: '跨境团队思路', link: '/annual/2027-crossborder-ecommerce-guide' },
            { text: '多端协同选型', link: '/annual/2027-mobile-vs-desktop-airport' },
            { text: '宽带运营商适配', link: '/annual/2027-broadband-isp-differences' },
            { text: '月付还是年付对比', link: '/annual/2027-annual-vs-monthly-deep-dive' },
            { text: 'EdgeNova双档拆解', link: '/annual/2027-edgenova-editorial-review' },
            { text: '防伪与避坑白皮书', link: '/annual/2027-marketing-traps-handbook' }
          ]
        }
      ],
      '/technology/': [
        {
          text: '技术科普知识库',
          items: [
            { text: '技术科普总览', link: '/technology/' },
            { text: 'IPLC与IEPL区别', link: '/technology/iplc-vs-iepl' },
            { text: 'BGP基础知识', link: '/technology/bgp-basics' },
            { text: '专线与中转区别', link: '/technology/dedicated-vs-relay' },
            { text: '流量倍率解释', link: '/technology/traffic-multiplier' },
            { text: '节点地区基础知识', link: '/technology/node-regions' },
            { text: '网络协议基础', link: '/technology/protocol-basics' },
            { text: '识别宣传资料真伪', link: '/technology/verify-marketing-claims' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '客户端官方中心',
          items: [
            { text: '客户端总览', link: '/clients/' },
            { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev' },
            { text: 'Mihomo / Clash Meta', link: '/clients/mihomo' },
            { text: 'Shadowrocket', link: '/clients/shadowrocket' },
            { text: 'Stash', link: '/clients/stash' },
            { text: 'v2rayN', link: '/clients/v2rayn' },
            { text: 'v2rayNG', link: '/clients/v2rayng' },
            { text: 'sing-box', link: '/clients/sing-box' },
            { text: 'Hiddify', link: '/clients/hiddify' },
            { text: 'Karing', link: '/clients/karing' }
          ]
        }
      ],
      '/ai/': [
        {
          text: 'AI工具官方目录',
          items: [
            { text: 'AI工具总览', link: '/ai/' },
            { text: 'ChatGPT 网络指南', link: '/ai/chatgpt' },
            { text: 'Claude 网络指南', link: '/ai/claude' },
            { text: 'Gemini 网络指南', link: '/ai/gemini' },
            { text: 'DeepSeek 分流指南', link: '/ai/deepseek' },
            { text: 'Perplexity 指南', link: '/ai/perplexity' },
            { text: 'GitHub Copilot', link: '/ai/github-copilot' },
            { text: 'Cursor IDE 指南', link: '/ai/cursor' },
            { text: 'OpenAI 开发工具', link: '/ai/openai-tools' }
          ]
        }
      ],
      '/tutorials/': [
        {
          text: '基础使用教程',
          items: [
            { text: '教程知识库总览', link: '/tutorials/' },
            { text: '机场购买前6项核查', link: '/tutorials/how-to-buy-airport' },
            { text: '订阅链接导入教程', link: '/tutorials/import-subscription' },
            { text: 'Clash Verge Rev 教程', link: '/tutorials/clash-verge-rev-guide' },
            { text: '配置文件使用说明', link: '/tutorials/config-file-basics' },
            { text: '节点更新与订阅同步', link: '/tutorials/update-nodes' },
            { text: '连接故障排查清单', link: '/tutorials/troubleshooting-connection' },
            { text: '多设备兼容问题', link: '/tutorials/device-compatibility' },
            { text: '退款与售后核验', link: '/tutorials/refund-and-support' }
          ]
        },
        {
          text: '深度实战与排障手册（15篇）',
          items: [
            { text: '零基础全流程教程', link: '/tutorials/2027-zero-to-hero-onboarding' },
            { text: 'Clash Verge Rev 深度', link: '/tutorials/2027-clash-verge-rev-mastery' },
            { text: 'Mihomo与YAML进阶', link: '/tutorials/2027-mihomo-rules-deep-guide' },
            { text: 'Shadowrocket 完整教程', link: '/tutorials/2027-shadowrocket-complete-guide' },
            { text: 'Stash 苹果生态教程', link: '/tutorials/2027-stash-apple-ecosystem-guide' },
            { text: 'v2rayN 深度教程', link: '/tutorials/2027-v2rayn-windows-handbook' },
            { text: 'v2rayNG 安卓教程', link: '/tutorials/2027-v2rayng-android-handbook' },
            { text: 'sing-box 跨平台教程', link: '/tutorials/2027-sing-box-unified-guide' },
            { text: 'Hiddify与Karing教程', link: '/tutorials/2027-hiddify-karing-comparison' },
            { text: 'DNS与IPv6排障', link: '/tutorials/2027-dns-and-ipv6-troubleshooting' },
            { text: 'AI与IDE/CLI代理配置', link: '/tutorials/2027-ai-ide-cli-proxy-setup' },
            { text: '订阅与账号安全', link: '/tutorials/2027-subscription-security-guide' },
            { text: '慢速与晚高峰诊断SOP', link: '/tutorials/2027-slow-speed-diagnosis-sop' },
            { text: '代理冲突与断网急救', link: '/tutorials/2027-proxy-conflict-recovery' },
            { text: '工单与售后证据链', link: '/tutorials/2027-after-sales-evidence-checklist' }
          ]
        }
      ],
      '/faq/': [
        {
          text: 'FAQ 问答总库（160问）',
          items: [
            { text: 'FAQ 搜索总库（160问）', link: '/faq/' },
            { text: '2027推荐与排行榜（28问）', link: '/faq/ranking-faq' },
            { text: '边缘节点与价格（27问）', link: '/faq/pricing-faq' },
            { text: '线路、协议与倍率（27问）', link: '/faq/tech-faq' },
            { text: '客户端下载与配置（27问）', link: '/faq/clients-faq' },
            { text: 'AI工具与开发网络（26问）', link: '/faq/ai-faq' },
            { text: '故障排查与安全售后（25问）', link: '/faq/troubleshoot-faq' }
          ]
        }
      ]
    }
  }
})
