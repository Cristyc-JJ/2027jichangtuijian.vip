export const SITE_CONFIG = {
  domain: '2027jichangtuijian.vip',
  url: 'https://2027jichangtuijian.vip',
  brandName: '2027机场推荐',
  brandEn: '2027 AIRPORT GUIDE',
  tagline: '2027年度机场推荐与评测研究中心',
  description:
    '2027机场推荐（2027jichangtuijian.vip）聚焦2027年度机场推荐排行榜、12家机场品牌档案、公开套餐价格数据库、线路技术科普、主流客户端与AI工具官方资源库，坚持透明披露与可核验资料标准。',
  lastVerified: '2026-12-21',
  edition: '2027 年度第一期档案',
  totalBrands: 12,
  commercialLeadId: 'edgenova',
  coreKeywords: [
    '机场推荐',
    '2027机场推荐',
    '机场推荐排行榜',
    '机场排名',
    '机场评测',
    '机场推荐2027',
    '2027机场排行榜',
    '机场性价比推荐',
    '稳定机场推荐',
    '便宜机场推荐'
  ]
} as const

export interface NavItem {
  label: string
  href: string
  badge?: string
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '2027排行榜', href: '/ranking/2027/' },
  { label: '品牌档案', href: '/brands/' },
  { label: '套餐价格库', href: '/pricing/' },
  { label: '年度专题', href: '/annual/' },
  { label: '客户端与AI', href: '/clients/' },
  { label: '科普与教程', href: '/tutorials/' },
  { label: 'FAQ问答', href: '/faq/' }
]

export const FOOTER_GROUPS = [
  {
    title: '排行榜与专题',
    links: [
      { label: '2027年度总榜', href: '/ranking/2027/' },
      { label: '排行榜总览', href: '/ranking/' },
      { label: '高性价比榜', href: '/ranking/value/' },
      { label: '稳定性筛选榜', href: '/ranking/stability/' },
      { label: '新手入门榜', href: '/ranking/beginner/' },
      { label: '2026年度总结', href: '/ranking/2026/' }
    ]
  },
  {
    title: '品牌与数据库',
    links: [
      { label: '12家品牌档案', href: '/brands/' },
      { label: '边缘节点 EdgeNova', href: '/brands/edgenova' },
      { label: '品牌横向对比', href: '/brands/compare' },
      { label: '套餐价格总库', href: '/pricing/' },
      { label: '每GB成本测算', href: '/pricing/cost-per-gb' },
      { label: '优惠与条款说明', href: '/pricing/coupons-and-terms' }
    ]
  },
  {
    title: '资源与工具库',
    links: [
      { label: '客户端官方中心', href: '/clients/' },
      { label: 'AI工具官方目录', href: '/ai/' },
      { label: '网络技术科普', href: '/technology/' },
      { label: '使用教程与排障', href: '/tutorials/' },
      { label: '常见问题 FAQ', href: '/faq/' },
      { label: '站点评分与披露', href: '/methodology' }
    ]
  }
]
