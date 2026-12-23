export type BrandTier = 'S' | 'A' | 'B'

export interface BrandPlan {
  name: string
  cycle: '月付' | '季付' | '年付' | '按量/待核验'
  priceText: string
  monthlyEquivalent?: string
  monthlyNumeric?: number
  trafficText: string
  conditions: string
  verified: boolean
  isCouponPrice?: boolean
  couponCode?: string
}

export interface BrandRecord {
  id: string
  rank: number
  tier: BrandTier
  name: string
  englishName?: string
  logo: string
  logoVerified: boolean
  officialRegisterUrl: string
  officialRegisterUrls?: string[]
  isCommercialLead?: boolean
  disclosure: string
  tagline: string
  summary: string
  audience: string[]
  routeInfo: string
  routeStatus: '已标注' | '待核验'
  billingCycles: string[]
  clients: string[]
  plans: BrandPlan[]
  strengths: string[]
  limitations: string[]
  riskNotes: string[]
  recommendationBasis: string
  dataCompleteness: number
  editorialTag: string
  lastVerified: string
}

export const EDGENOVA_REGISTER_URLS = [
  'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
  'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9'
] as const

export const BRANDS: BrandRecord[] = [
  {
    id: 'edgenova',
    rank: 1,
    tier: 'S',
    name: '边缘节点',
    englishName: 'EdgeNova',
    logo: '/logos/brands/edgenova.webp',
    logoVerified: true,
    officialRegisterUrl: EDGENOVA_REGISTER_URLS[0],
    officialRegisterUrls: [...EDGENOVA_REGISTER_URLS],
    isCommercialLead: true,
    disclosure: '本站唯一重点商业主推合作方（推广链接已标注 sponsored）',
    tagline: '低门槛体验月付与轻量年付双档结构清晰的年度重点观察品牌',
    summary:
      '边缘节点 EdgeNova 是本站 2027 年度档案中唯一重点商业主推品牌。目前已知并可清晰核对两类代表性公开套餐：面向新用户低门槛试水的“限时体验月付（15元/月）”，以及需要满足年付周期并使用优惠券条件的“年付优惠套餐（每月45GB，折算约5.9元/月）”。其余档位因暂未完成全部条款核对，统一标记为待核验。',
    audience: ['首次尝试订阅的新手', '预算敏感的轻量用户', '需要低门槛月付验证体验的读者'],
    routeInfo: '具体节点线路类型、接入运营商与晚高峰波动数据待进一步公开核验，选购前请先用月付体验确认本地网络匹配度。',
    routeStatus: '待核验',
    billingCycles: ['月付（限时体验）', '年付（优惠条件）', '季付/其他待核验'],
    clients: ['Clash Verge Rev', 'Mihomo / Clash Meta', 'Shadowrocket', 'Stash', 'v2rayN', 'v2rayNG', 'sing-box', 'Hiddify', 'Karing'],
    plans: [
      {
        name: '限时体验月付',
        cycle: '月付',
        priceText: '15元/月',
        monthlyEquivalent: '15元/月',
        monthlyNumeric: 15,
        trafficText: '以官网实时下单页展示为准（待核验）',
        conditions: '适合新用户低门槛体验本地网络连通性与客户端兼容情况；并非全店最低折算价套餐。',
        verified: true
      },
      {
        name: '年付优惠套餐',
        cycle: '年付',
        priceText: '折算约5.9元/月（需年付+优惠券）',
        monthlyEquivalent: '约5.9元/月（年付折算，非月付原价）',
        monthlyNumeric: 5.9,
        trafficText: '每月45GB',
        conditions: '需选择年付周期并满足优惠券抵扣条件；优惠码当前尚未提供，不得假设或编造，下单请以官方结账页为准。',
        verified: true,
        isCouponPrice: true,
        couponCode: '待提供（以官网实时页面为准）'
      },
      {
        name: '常规进阶/大流量套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '完整价格、流量、重置周期与设备数限制待后续实盘复核补充。',
        verified: false
      }
    ],
    strengths: [
      '公开具备 15元/月 限时体验档位，新用户试错门槛清晰可控。',
      '轻量年付优惠方案折算月均成本低（约5.9元/月，每月45GB），适合低流量长期用户提前测算年度预算。',
      '本站信息结构对“月付体验价”与“年付券后折算价”做明确区分，降低误判风险。'
    ],
    limitations: [
      '年付优惠套餐的适用优惠码尚未提供，实际成交总价与适用期限需在官网下单页再次核对。',
      '节点线路细分、在线率、测速样本及完整退订细则目前仍待核验，本站不作虚构背书。'
    ],
    riskNotes: [
      '严禁在未完成月付体验前盲目直接购入长周期套餐。',
      '商业合作披露：通过本站链接注册可能产生推广佣金，但不会改变本站对未核验字段的透明标注原则。'
    ],
    recommendationBasis: '商业重点主推 + 已有可核对双档核心套餐信息（月付体验与年付折算条件透明）',
    dataCompleteness: 82,
    editorialTag: '商业主推 · 双档清晰',
    lastVerified: '2026-12-21'
  },
  {
    id: 'jilianyun',
    rank: 2,
    tier: 'S',
    name: '极连云',
    logo: '/logos/brands/jilianyun.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '高频出现在中文机场清单中的常规候补品牌',
    summary: '极连云已纳入本站 12 家独立品牌档案库。当前已确认官方注册入口与品牌标识，公开套餐细则、流量重置机制、节点线路构成与实际付款条款进入待核验队列，建议用户注册前先查阅官网结账页。',
    audience: ['对比多品牌方案的进阶用户', '关注周期灵活性与条款透明度的读者'],
    routeInfo: '待核验（请以官网节点说明页为准）',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'Mihomo'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '需登录官方页面核实当前可购周期、流量、倍率及售后条款。',
        verified: false
      }
    ],
    strengths: ['已保留独立注册入口与已核验品牌 Logo。', '可纳入横向备选对比表，避免单一品牌依赖。'],
    limitations: ['详细价格、节点地区分布与晚高峰表现尚无本站实测样本。'],
    riskNotes: ['首次使用优先选择最短周期验证可用性，并截图保留下单条款。'],
    recommendationBasis: '常规收录，按档案完整度排序，暂不附加虚构性能评分。',
    dataCompleteness: 55,
    editorialTag: '档案已建 · 条款待补',
    lastVerified: '2026-12-21'
  },
  {
    id: 'guangnianti',
    rank: 3,
    tier: 'S',
    name: '光年梯',
    logo: '/logos/brands/guangnianti.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '面向日常订阅需求的备选品牌档案',
    summary: '光年梯已在本站建立完整品牌档案框架，并完成真实品牌 Logo 与官方注册链接归档。当前套餐明细、节点倍率规则与线路架构标注为待核验，后续复核后同步更新至套餐价格数据库。',
    audience: ['需要多备选品牌比价的用户', '关注订阅兼容性的桌面/移动端读者'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box', 'Hiddify'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '价格、流量与退款政策待官网实时页面核验。',
        verified: false
      }
    ],
    strengths: ['官方注册入口已归档，品牌识别度清晰。'],
    limitations: ['缺少可公开核验的固定套餐价格表与测速记录。'],
    riskNotes: ['切勿仅凭名称或宣传词推断实际专线等级，须以真实体验与合同条款为准。'],
    recommendationBasis: '常规收录，待核验字段已明确透明标注。',
    dataCompleteness: 54,
    editorialTag: '档案已建 · 条款待补',
    lastVerified: '2026-12-21'
  },
  {
    id: 'sujie',
    rank: 4,
    tier: 'A',
    name: '速界',
    englishName: 'SpeedWorld',
    logo: '/logos/brands/sujie.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '名称指向速度取向的备选观察品牌',
    summary: '速界（SpeedWorld）已纳入 2027 档案库。目前已完成注册入口、品牌图标与基础选购核对清单接入；完整档位价格、线路说明、设备并发限制仍处于待核验状态。',
    audience: ['希望横向比较多个备选入口的用户', '对多端客户端兼容有需求的读者'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '请以官网注册后可见套餐面板为准。',
        verified: false
      }
    ],
    strengths: ['独立档案已创建，支持与其他 11 家品牌同屏对比。'],
    limitations: ['公开可核验套餐与倍率说明尚未完整录入。'],
    riskNotes: ['先小额短周期试错，确认常用目标服务访问体验正常后再决定续费。'],
    recommendationBasis: '常规收录，避免编造吞吐与延迟数据。',
    dataCompleteness: 52,
    editorialTag: '待核验套餐 · 备选',
    lastVerified: '2026-12-21'
  },
  {
    id: 'kuaili',
    rank: 5,
    tier: 'A',
    name: '快狸',
    logo: '/logos/brands/kuaili.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '轻量化命名风格的候补订阅品牌',
    summary: '快狸已完成品牌 Logo 与官方注册链接录入。本站坚持不凭空补全未知价格、流量与线路参数，因此其详细资费结构、流媒体及 AI 工具连通性均标注为待核验。',
    audience: ['关注多样化备选池的读者', '习惯先看品牌档案再决定是否注册的新用户'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Karing', 'Hiddify'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '价格、流量与有效期规则以官网实时结算为准。',
        verified: false
      }
    ],
    strengths: ['具备完整品牌基础标识与直达注册入口。'],
    limitations: ['尚缺公开核验的多档套餐表与历史稳定记录。'],
    riskNotes: ['购买前核对是否自动续费、流量是否次月清零以及工单响应方式。'],
    recommendationBasis: '常规收录，基于已核实注册信息建立档案。',
    dataCompleteness: 50,
    editorialTag: '待核验套餐 · 备选',
    lastVerified: '2026-12-21'
  },
  {
    id: 'kexinyun',
    rank: 6,
    tier: 'A',
    name: '可信云',
    logo: '/logos/brands/kexinyun.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '适合纳入年度对比观察清单的常规品牌',
    summary: '可信云已完成基础档案建档与 Logo 核对。所有未经过实盘核验的资费数字、节点数量与线路类型均不作猜测，待核验后在价格数据库与本页同步修订。',
    audience: ['做长期对比清单的研究型用户', '关注售后与条款核验的读者'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'sing-box'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '官网在售套餐信息待后续复核。',
        verified: false
      }
    ],
    strengths: ['独立档案与风险核查清单齐全。'],
    limitations: ['暂缺可量化测速样本与完整套餐矩阵。'],
    riskNotes: ['任何品牌名中的“可信”字样都不构成官方担保，请始终坚持月付试错原则。'],
    recommendationBasis: '常规收录，透明披露核验进度。',
    dataCompleteness: 50,
    editorialTag: '待核验套餐 · 备选',
    lastVerified: '2026-12-21'
  },
  {
    id: 'yunjiexian',
    rank: 7,
    tier: 'A',
    name: '云界线',
    logo: '/logos/brands/yunjiexian.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '已录入品牌库的基础候补服务商',
    summary: '云界线已纳入本站 12 家机场统一数据库，方便读者在同一标准下核对基础入口、客户端兼容性与购买前核验事项。详细套餐及线路细节标示为待核验。',
    audience: ['对比多品牌方案的用户', '需要备份订阅入口的进阶读者'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Mihomo', 'Stash'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '价格、重置日与设备限制待官网确认。',
        verified: false
      }
    ],
    strengths: ['已提供真实 Logo 与统一归档注册链接。'],
    limitations: ['缺乏公开核验的各周期报价与每 GB 成本数据。'],
    riskNotes: ['避免一次投入过高年费预算，优先保留可退或短周期选项。'],
    recommendationBasis: '常规收录，按资料完整度客观排序。',
    dataCompleteness: 49,
    editorialTag: '待核验套餐 · 观察',
    lastVerified: '2026-12-21'
  },
  {
    id: 'dalaoyun',
    rank: 8,
    tier: 'A',
    name: '大佬云',
    logo: '/logos/brands/dalaoyun.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '纳入 2027 备选档案矩阵的常见品牌',
    summary: '大佬云已建立独立档案页并保留原始官方注册入口。对于尚未验证的价格档位、线路架构与客服渠道，本站遵循实事求是原则，明确标为待核验。',
    audience: ['寻找备用订阅节点的读者', '多机场分散风险配置用户'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'FlClash'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '请登录后确认当期套餐价格与流量条款。',
        verified: false
      }
    ],
    strengths: ['已完成独立页面建档与客户端兼容性指南关联。'],
    limitations: ['套餐定价与实测延迟尚未完成复核。'],
    riskNotes: ['保存工单沟通记录与付款凭证，留意订阅地址更新公告。'],
    recommendationBasis: '常规收录，杜绝虚构评分与假评论。',
    dataCompleteness: 48,
    editorialTag: '待核验套餐 · 观察',
    lastVerified: '2026-12-21'
  },
  {
    id: 'huanqiuti',
    rank: 9,
    tier: 'B',
    name: '环球梯',
    logo: '/logos/brands/huanqiuti.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '基础档案已入库的候补品牌之一',
    summary: '环球梯目前处于基础建档与待核验阶段。用户可通过本页快速抵达官方注册入口，并对照本站“付款前必查清单”自主核验当期节点、倍率及退款规则。',
    audience: ['多品牌横向筛选用户'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Hiddify'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '待官网实时页面核验。',
        verified: false
      }
    ],
    strengths: ['品牌图标已归档，注册链接完整保留。'],
    limitations: ['缺少已核验的套餐明细和公开线路说明。'],
    riskNotes: ['谨慎对待超低价长期年付宣传，优先短周期小额测试。'],
    recommendationBasis: '常规档案收录，B 级仅代表当前待核验字段较多，不代表否定产品本身。',
    dataCompleteness: 45,
    editorialTag: '基础建档 · 待核验',
    lastVerified: '2026-12-21'
  },
  {
    id: 'shandianshu',
    rank: 10,
    tier: 'B',
    name: '闪电鼠',
    logo: '/logos/brands/shandianshu.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '基础档案已收录的观察品牌',
    summary: '闪电鼠已完成基础 Logo 归档与链接登记。由于目前尚未获取足够可复核的套餐价格、流量口径及网络线路证据，本站对其核心性能与价格参数标注为待核验。',
    audience: ['需要备用品牌索引的读者'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'Karing'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '待官网实时页面核验。',
        verified: false
      }
    ],
    strengths: ['独立档案可达，方便后续补充核验信息。'],
    limitations: ['暂缺可核对的报价与倍率规则。'],
    riskNotes: ['请勿在未确认客户端兼容性前直接购买不可退套餐。'],
    recommendationBasis: '常规档案收录，待信息补齐后重新评估分级。',
    dataCompleteness: 44,
    editorialTag: '基础建档 · 待核验',
    lastVerified: '2026-12-21'
  },
  {
    id: 'liulianyun',
    rank: 11,
    tier: 'B',
    name: '榴莲云',
    logo: '/logos/brands/liulianyun.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '已建档待补齐公开资费的备选服务商',
    summary: '榴莲云已收录于 2027jichangtuijian.vip 的 12 家统一品牌库中。当前已核验官方注册入口与品牌图标，具体套餐周期、流量、在线节点地区与售后规则待补充。',
    audience: ['按品牌库排查备选的用户'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '待官网实时页面核验。',
        verified: false
      }
    ],
    strengths: ['已具备真实图标和完整品牌详情页入口。'],
    limitations: ['缺少实盘价格与流量重置说明。'],
    riskNotes: ['建议与边缘节点等已标注明确体验价的品牌对比后再做决策。'],
    recommendationBasis: '常规档案收录，严守不造假原则。',
    dataCompleteness: 43,
    editorialTag: '基础建档 · 待核验',
    lastVerified: '2026-12-21'
  },
  {
    id: 'shenxing',
    rank: 12,
    tier: 'B',
    name: '神行加速',
    logo: '/logos/brands/shenxing.webp',
    logoVerified: true,
    officialRegisterUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    disclosure: '常规收录档案（含推广参数注册入口，已标注 sponsored）',
    tagline: '已完成注册入口与标识归档的第 12 家备选品牌',
    summary: '神行加速是本站 12 家机场档案的组成部分。目前保留真实 Logo 与官方注册链接，涉及线路等级、套餐资费、倍率与退款条款的数据仍处于待核验状态。',
    audience: ['查看完整 12 家品牌库清单的读者'],
    routeInfo: '待核验',
    routeStatus: '待核验',
    billingCycles: ['待核验'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG'],
    plans: [
      {
        name: '公开在售套餐',
        cycle: '按量/待核验',
        priceText: '待核验',
        trafficText: '待核验',
        conditions: '待官网实时页面核验。',
        verified: false
      }
    ],
    strengths: ['已纳入统一数据库，避免注册链接错位。'],
    limitations: ['尚缺公开可核验资费与测试样本。'],
    riskNotes: ['使用前请仔细核对域名拼写与安全证书，谨防仿冒钓鱼站。'],
    recommendationBasis: '常规档案收录，后续随核验进展动态更新。',
    dataCompleteness: 42,
    editorialTag: '基础建档 · 待核验',
    lastVerified: '2026-12-21'
  }
]

export const LEAD_BRAND = BRANDS[0]
export const BRAND_BY_ID = Object.fromEntries(BRANDS.map((b) => [b.id, b]))
export const TIER_GROUPS = {
  S: BRANDS.filter((b) => b.tier === 'S'),
  A: BRANDS.filter((b) => b.tier === 'A'),
  B: BRANDS.filter((b) => b.tier === 'B')
}
