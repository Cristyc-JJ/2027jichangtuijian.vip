import fs from 'node:fs'
import path from 'node:path'

const TODAY = '2026-12-21'
const DOCS = path.resolve('docs')

function writeDoc(relPath, content) {
  const full = path.join(DOCS, relPath)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, content.trimStart(), 'utf8')
}

const BRANDS = [
  { id: 'edgenova', rank: 1, tier: 'S', name: '边缘节点', en: 'EdgeNova', url: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9', lead: true, comp: 82, clients: 'Clash Verge Rev、Mihomo、Shadowrocket、Stash、v2rayN、v2rayNG、sing-box、Hiddify、Karing' },
  { id: 'jilianyun', rank: 2, tier: 'S', name: '极连云', en: '', url: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5', lead: false, comp: 55, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、v2rayNG、Mihomo' },
  { id: 'guangnianti', rank: 3, tier: 'S', name: '光年梯', en: '', url: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz', lead: false, comp: 54, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、sing-box、Hiddify' },
  { id: 'sujie', rank: 4, tier: 'A', name: '速界', en: 'SpeedWorld', url: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY', lead: false, comp: 52, clients: 'Clash Verge Rev、Mihomo、Shadowrocket、v2rayN、v2rayNG' },
  { id: 'kuaili', rank: 5, tier: 'A', name: '快狸', en: '', url: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU', lead: false, comp: 50, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、Karing、Hiddify' },
  { id: 'kexinyun', rank: 6, tier: 'A', name: '可信云', en: '', url: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx', lead: false, comp: 50, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、v2rayNG、sing-box' },
  { id: 'yunjiexian', rank: 7, tier: 'A', name: '云界线', en: '', url: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT', lead: false, comp: 49, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、Mihomo、Stash' },
  { id: 'dalaoyun', rank: 8, tier: 'A', name: '大佬云', en: '', url: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf', lead: false, comp: 48, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、v2rayNG、FlClash' },
  { id: 'huanqiuti', rank: 9, tier: 'B', name: '环球梯', en: '', url: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF', lead: false, comp: 45, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、Hiddify' },
  { id: 'shandianshu', rank: 10, tier: 'B', name: '闪电鼠', en: '', url: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9', lead: false, comp: 44, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、Karing' },
  { id: 'liulianyun', rank: 11, tier: 'B', name: '榴莲云', en: '', url: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v', lead: false, comp: 43, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、sing-box' },
  { id: 'shenxing', rank: 12, tier: 'B', name: '神行加速', en: '', url: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO', lead: false, comp: 42, clients: 'Clash Verge Rev、Shadowrocket、v2rayN、v2rayNG' }
]

let count = 0
function add(rel, content) {
  writeDoc(rel, content)
  count++
}

// =========================
// 1. RANKING CLUSTER (6)
// =========================
const rankingPages = [
  ['ranking/index.md', '机场推荐排行榜总览：6大维度榜单与透明排序规则', '2027机场推荐排行榜总览，集中展示年度总榜、高性价比榜、稳定性筛选榜、新手入门榜及2026回顾榜。', 'all', '排行榜总览',
    '本站将机场排行榜拆分为 6 个独立维度，避免用单一“综合分”掩盖价格周期、试用门槛与信息完整度差异。点击下方任意入口可查看对应场景的筛选逻辑。',
    `- [2027年度机场推荐排行榜](/ranking/2027/)\n- [2026年度回顾榜](/ranking/2026/)\n- [高性价比机场推荐榜](/ranking/value/)\n- [稳定性筛选观察榜](/ranking/stability/)\n- [新手入门机场推荐榜](/ranking/beginner/)`],
  ['ranking/2027/index.md', '2027年度机场推荐排行榜：12家品牌档案与选购依据', '2027机场推荐排行榜最新一期，透明列示边缘节点EdgeNova公开套餐与12家品牌官方入口、分级依据及待核验字段。', '2027', '2027年度总榜',
    '本期 2027 年度机场推荐排行榜优先展示信息完整度高、价格前提透明、且标注商业合作关系的品牌档案。边缘节点（EdgeNova）为本站唯一重点商业主推品牌，其余 11 家按档案核验进度客观归档。',
    `在阅读榜单时请重点核对：是否写清月付原价与年付折算价的区别、是否注明待核验字段，以及是否提供可跳转的品牌详情档案。`],
  ['ranking/2026/index.md', '2026年度机场排行榜回顾：市场变化与避坑复盘', '回顾2026年度中文机场推荐榜单观察与市场变化，总结新手踩坑原因并为2027选购提供参照。', '2026', '2026年度回顾',
    '2026 年的机场选择呈现出三个显著变化：客户端生态向 Mihomo 与 sing-box 集中、轻量年付套餐和优惠券宣传增多、以及用户对“先月付验证”共识加强。',
    `配合阅读：[2026年度机场总结](/annual/2026-summary) 与 [2027年度选购前瞻](/annual/2027-outlook)。`],
  ['ranking/value/index.md', '高性价比机场推荐榜：按周期与每GB成本科学筛选', '高性价比机场推荐榜单与成本筛选方法，拆解月付体验价与年付优惠折算价的真实差异。', 'value', '高性价比榜',
    '真正的高性价比不是海报上的“最低折算月价”，而是在满足日常流量、晚高峰可用性与短周期试错条件下，单位实际消耗流量的总支出最低。',
    `使用 [每GB成本测算器](/pricing/cost-per-gb) 可自行代入周期、实付总额与流量配额核对真实单价。`],
  ['ranking/stability/index.md', '稳定机场推荐观察榜：如何识别可核验的稳定性证据', '稳定机场推荐筛选维度与自测方法，拒绝编造在线率与测速数据，教你用同条件观察法判断晚高峰表现。', 'stability', '稳定性筛选',
    '本站目前不对未完成长期实盘采样的品牌虚构“99.9% 在线率”。稳定性榜单优先提醒读者通过早中晚三时段对比、多网络（宽带+蜂窝）复测与备用订阅策略降低断连风险。',
    `延伸阅读：[IPLC与IEPL区别](/technology/iplc-vs-iepl) 与 [连接故障排查清单](/tutorials/troubleshooting-connection)。`],
  ['ranking/beginner/index.md', '新手机场推荐榜：低门槛月付试错与客户端快速上手', '面向首次订阅用户的新手机场推荐榜，重点标注低门槛体验月付方案与零基础客户端搭配路径。', 'beginner', '新手入门榜',
    '如果你是第一次使用机场服务，最重要的不是追求复杂专线术语，而是按“先买最短周期体验 → 用官方客户端导入 → 验证常用网站与 AI 工具”三步完成闭环。',
    `推荐同步查看：[机场购买前6项核查](/tutorials/how-to-buy-airport) 与 [Clash Verge Rev 安装教程](/tutorials/clash-verge-rev-guide)。`]
]

for (const [file, title, desc, mode, cat, lead, extra] of rankingPages) {
  add(file, `---
title: ${title}
description: ${desc}
category: ${cat}
lastVerified: ${TODAY}
---

# ${title}

${lead}

::: info 透明披露与核验原则
边缘节点（EdgeNova）为本站唯一重点商业主推合作方，站内所有含推广参数的注册链接均标注 \`rel="sponsored"\`。未取得公开可复核依据的测速、在线率、节点数量及价格字段统一标为 **待核验**。
:::

<RankingTable mode="${mode}" />

## 阅读说明与核验建议

${extra}

- **区分价格口径**：年付优惠折算月价必须写明周期与优惠券条件，不能等价于普通月付价格。
- **短周期先行**：无论榜单排名如何，新用户均应优先测试当地宽带与晚高峰兼容性。
- **查看完整治理规则**：[评分规则与商业披露](/methodology)
`)
}

// =========================
// 2. BRANDS CLUSTER (14)
// =========================
add('brands/index.md', `---
title: 12家机场品牌档案库：官方入口、核验状态与对比索引
description: 收录边缘节点EdgeNova、极连云、光年梯等12家机场独立品牌档案，统一记录真实Logo、官方注册链接、套餐核验状态与风险提示。
category: 品牌档案
lastVerified: ${TODAY}
---

# 12 家机场品牌档案库

每家收录品牌均对应独立档案页，采用统一的“基础标识 → 套餐状态 → 优缺点 → 适用人群 → 风险核查”结构，方便读者在同一基准下横向核对。

<BrandGrid />

## 快速工具

- 想同屏比较 2–4 家品牌？打开 [品牌横向对比工具](/brands/compare)
- 想查月付/年付每 GB 真实成本？打开 [每GB成本测算器](/pricing/cost-per-gb)
`)

add('brands/compare.md', `---
title: 12家机场品牌横向对比工具：同屏比较档案、价格与客户端
description: 交互式机场品牌对比工具，支持在12家已建档品牌中任选2至4家同屏核对公开价格状态、商业披露与支持客户端。
category: 品牌对比
lastVerified: ${TODAY}
---

# 12 家机场品牌横向对比工具

在多家候补机场之间犹豫时，最有效的方法是把关键条款放在同一张表里比较。以下交互面板直接读取本站统一品牌数据库，避免不同页面出现链接错位或口径冲突。

<BrandCompare />

## 对比时最容易忽略的 3 件事

1. **周期差异**：把“年付券后折算月价”和“月付原价”直接比高低没有意义，必须同时看实付总金额与退订规则。
2. **倍率规则**：同等标称流量下，2x 节点的实际消耗速度是 1x 节点的两倍。
3. **待核验项**：当某品牌关键参数标注“待核验”时，说明本站尚未完成实时复核，注册后请先自行核对官网结算页。
`)

for (const b of BRANDS) {
  const fullName = b.en ? `${b.name} ${b.en}` : b.name
  const planSection = b.lead
    ? `| 套餐名称 | 付款周期 | 公开价格 | 流量信息 | 前置条件与核验状态 |
| --- | --- | --- | --- | --- |
| 限时体验月付 | 月付 | **15元/月** | 以官网下单页为准（待核验） | 适合新用户低门槛体验，**并非**全店最低价套餐（已确认） |
| 年付优惠套餐 | 年付 | **折算约5.9元/月** | 每月45GB | 需选择年付周期并使用优惠券抵扣；折算月价非月付原价。优惠码当前尚未提供，不得编造（已确认核心条件） |
| 其他常规/大流量档 | 待核验 | 待核验 | 待核验 | 完整价格、重置周期与设备数待后续核验 |`
    : `| 套餐名称 | 付款周期 | 公开价格 | 流量信息 | 状态说明 |
| --- | --- | --- | --- | --- |
| 在售公开套餐 | 待核验 | 待核验 | 待核验 | 请通过官方注册入口登录后以实时结账页为准 |`

  const extraLead = b.lead
    ? `## 核心套餐双档说明（重要区分）

本站特意将 ${fullName} 的两类已知公开套餐拆开呈现，避免混淆：

1. **限时体验月付（15元/月）**：定位是让首次接触的新用户以较低一次性支出验证本地宽带、移动网络与客户端导入流程。它**不是**最低月均价方案。
2. **年付优惠套餐（每月45GB，折算约5.9元/月）**：该价格建立在“年付周期 + 使用优惠券”双重前提之上。当前站方尚未提供具体优惠码，我们绝不自行编造假代码；实际付款前请在官网结账页核对最终总额与有效期。`
    : `## 档案核验说明

${fullName} 已纳入本站 12 家统一品牌资料库（总榜第 ${b.rank} 位，${b.tier} 级建档）。目前我们已核实其官方注册入口与品牌图标，但尚未取得完整可公开复核的最新套餐表、线路架构及测速证据，因此相关字段统一保持 **待核验**。`

  add(`brands/${b.id}.md`, `---
title: ${fullName}机场档案：套餐价格、官方入口与优缺点分析
description: ${fullName}独立品牌档案，汇总官方注册入口、公开套餐状态、支持客户端、优缺点、适用人群与付款前核验清单。
category: 品牌档案
lastVerified: ${TODAY}
---

# ${fullName} 机场品牌档案

<BrandArchiveHeader brandId="${b.id}" />

${b.lead ? '::: tip 商业推广透明披露\n边缘节点（EdgeNova）为本站唯一重点商业主推品牌，点击注册链接可能产生推广佣金。所有未核验数据均保持如实标注。\n:::' : '::: info 档案收录说明\n本页包含带推广参数的官方注册入口（已标注 `rel="sponsored"`）。涉及尚未核实的报价与性能参数，均标为待核验，不作虚构评测。\n:::'}

## 品牌简介与资料状态

${fullName} 目前在本站 2027 年度第一期档案中资料完整度为 **${b.comp}%**。本站坚持“真实数据优先、缺项留空”原则，不伪造节点数量、在线率、用户评分或运营年限。

${extraLead}

## 套餐价格与周期表

${planSection}

## 支持客户端兼容性参考

通常可搭配主流开源及正版客户端使用（导入前请确认官网订阅格式）：

- ${b.clients}

官方下载与安装步骤见 [客户端官方资源中心](/clients/)。

## 优缺点与风险提示

### 可确认优势
- 已保留独立品牌档案与已核验真实品牌 Logo，避免混淆仿冒站点。
- ${b.lead ? '具备 15元/月 低门槛体验档位，且对年付优惠折算条件做到透明拆解。' : '可与本站其余 11 家品牌在横向对比工具中同屏核查。'}

### 局限与待补齐项
- ${b.lead ? '年付优惠码暂未提供，部分进阶套餐及具体节点线路信息仍待核验。' : '固定套餐价格表、流量倍率及晚高峰实测数据目前均待核验。'}

### 风险与付款前核查
1. 优先选择最短周期小额验证，确认晚高峰与常用目标服务可用。
2. 截屏保存下单页面的流量、倍率、重置日与退款说明。
3. 核对浏览器地址栏域名，避免误入仿冒钓鱼页面。

## 相关入口

- [返回 12 家品牌档案库](/brands/)
- [2027 年度机场推荐排行榜](/ranking/2027/)
- [打开品牌横向对比工具](/brands/compare)
- <a href="${b.url}" target="_blank" rel="sponsored noopener noreferrer">前往 ${fullName} 官方注册入口 ↗</a>
`)
}

// =========================
// 3. PRICING CLUSTER (7)
// =========================
const pricingDocs = [
  ['pricing/index.md', '2027机场套餐价格数据库：周期对比、折算规则与透明核验', '2027机场套餐价格数据库总览，区分月付、季付、年付周期与优惠券折算口径，并提供交互式每GB成本测算工具。',
    '购买机场服务时，价格比较的最大陷阱是把“年付券后折算月价”和“单月原价”放在一起直接对比。本数据库把价格拆成 **付款周期、实付总额、可用流量、流量倍率、优惠条件** 五个维度。',
    `## 已知核验代表套餐（边缘节点 EdgeNova）

| 套餐名称 | 周期 | 价格口径 | 流量 | 条件说明 |
| --- | --- | --- | --- | --- |
| 限时体验月付 | 月付 | 15元/月 | 以官网实时页为准（待核验） | 新手低门槛试错；非最低价套餐 |
| 年付优惠套餐 | 年付 | 折算约5.9元/月 | 每月45GB | 需年付 + 优惠券；优惠码待提供 |

其余 11 家品牌的固定报价暂标为 **待核验**，可前往 [品牌档案库](/brands/) 逐一查看。

<CostCalculator />`],
  ['pricing/cost-per-gb.md', '每GB成本计算器：如何算出机场套餐的真实单价', '免费在线机场套餐每GB成本测算工具，帮你换算月付、季付、年付真实月均价与倍率修正后的单价。',
    '标称流量越大的套餐不一定越划算，关键看你每个月**实际用掉多少 GB** 以及常用节点的**流量倍率**。',
    `<CostCalculator />

## 计算公式

- 折算月均价 = 当期实付总价 ÷ 付款周期月数
- 理论每 GB 单价 = 当期实付总价 ÷（每月流量 × 周期月数）
- 倍率修正后单价 = 理论每 GB 单价 × 常用节点倍率

如果长期使用 2x 倍率节点，相当于真实每 GB 单价翻倍；如果每月只用 30GB 却买了 300GB 套餐，按实际使用量折算的单价也会远高于表面数字。`],
  ['pricing/monthly-plans.md', '月付机场套餐选购指南：新手低门槛体验怎么挑', '月付机场套餐的适用人群、优缺点与避坑核查点，重点说明体验月付为何适合首次试水。',
    '月付套餐最大的价值不是“单价最低”，而是把**试错风险锁死在一个月内**。对于首次接触某个品牌的新用户，月付几乎是最理性的起点。',
    `## 典型月付参考

- **边缘节点 EdgeNova · 限时体验月付**：15元/月（适合新用户低门槛验证本地网络与客户端兼容性；注意并非全店最低折算价）。

## 买月付前必问 3 个问题
1. 是否会自动续费？
2. 流量是按自然月 1 号重置，还是按购买日起算满 30 天？
3. 常用地区节点是不是高倍率计费？`],
  ['pricing/quarterly-plans.md', '季付机场套餐分析：什么时候适合从月付升级到季付', '季付机场套餐的定位与适用时机，对比月付与年付在现金流、风险与折扣之间的平衡。',
    '季付通常是“已完成月付验证，但还不想承担整年不确定性”用户的折中选项。',
    `## 升级到季付的 3 个前提
1. 已经完整体验过至少 2–4 周晚高峰表现，未出现持续断流。
2. 常用客户端（如 Clash Verge Rev、Shadowrocket）导入与自动更新顺畅。
3. 确认季付总价相比连续 3 个月月付确实有可核对的实惠，而非仅多送用不完的冗余流量。`],
  ['pricing/annual-plans.md', '年付机场套餐风险与收益：看懂折算月价的前提条件', '年付机场套餐深度解析，说明折算月价计算口径、优惠券前提以及选购前的风险控制方法。',
    '年付往往拥有全场最低的宣传月均价，但代价是**一次性锁定 12 个月预算**。',
    `## 必须拆开看“折算月价”

以本站已知的 **边缘节点 EdgeNova 年付优惠套餐** 为例：
- 标称流量：每月 45GB
- 优惠条件：需年付 + 使用优惠券
- 折算月均价：约 5.9 元/月（非单月原价）
- 优惠码状态：目前尚未提供，切勿相信来历不明的假代码。

## 年付风控原则
- 绝对不建议“首次注册直接盲买年付”。
- 仅将预算控制在可承受范围，并保留备用月付渠道。`],
  ['pricing/coupons-and-terms.md', '机场优惠券、折扣码与套餐条款解释', '系统解释机场优惠券常见限制、循环折扣与首期折扣区别，以及为何不能使用编造优惠码。',
    '同样是“8折优惠券”，**首期折扣**和**循环续费折扣**在第二期后的实际支出完全不同。',
    `## 常见优惠条件核查清单

| 条款名词 | 实际含义 | 购买前核对点 |
| --- | --- | --- |
| 首期优惠 | 仅本次新购订单打折 | 续费是否恢复原价 |
| 循环优惠 | 后续续费可继续享受 | 是否有最低周期限制 |
| 折算月价 | 年付/半年付总额÷月数 | 不是单月付款金额 |
| 优惠码待提供 | 官方暂未给出公开可用码 | 绝不使用虚构代码尝试 |`],
  ['pricing/traffic-comparison.md', '流量套餐怎么选：45GB、100GB与大流量适用场景对比', '按日常浏览、AI办公、短视频与4K视频场景测算每月真实流量需求，避免多买浪费。',
    '不同人群对流量的需求差异极大，买错档位比选错品牌更容易造成预算浪费。',
    `## 常见使用场景估算表（经验参考范围）

| 使用场景 | 建议月流量区间 | 说明 |
| --- | --- | --- |
| 轻量文字办公 / 查资料 / AI 对话 | 30–60 GB/月 | 如 45GB/月档位通常足够覆盖文字类与轻度图片需求 |
| 日常社交 + 1080P 视频 | 100–200 GB/月 | 若常使用高倍率节点需预留余量 |
| 高频 4K 流媒体 / 大文件下载 | 300 GB+/月 | 重点核对节点倍率与限速条款 |`]
]

for (const [file, title, desc, lead, body] of pricingDocs) {
  add(file, `---
title: ${title}
description: ${desc}
category: 套餐数据库
lastVerified: ${TODAY}
---

# ${title}

${lead}

${body}

## 延伸阅读

- [2027年度机场推荐排行榜](/ranking/2027/)
- [12家机场品牌横向对比](/brands/compare)
- [流量倍率计费规则解释](/technology/traffic-multiplier)
`)
}

// =========================
// 4. ANNUAL CLUSTER (6)
// =========================
const annualDocs = [
  ['annual/index.md', '年度专题研究：2026机场总结与2027选购前瞻', '2027机场推荐年度专题中心，汇总2026年度市场总结、评测回顾、2027前瞻趋势、选购指南与价格思路。',
    '年度专题从更长的时间维度观察中文机场生态的演变，帮助读者跳出单次促销噪声，建立可复用的选购框架。',
    `- [2026年度机场总结](/annual/2026-summary)\n- [2026年度评测回顾](/annual/2026-review)\n- [2027机场推荐前瞻](/annual/2027-outlook)\n- [2027机场选购指南](/annual/2027-buying-guide)\n- [2027价格趋势与选购思路](/annual/2027-price-trends)`],
  ['annual/2026-summary.md', '2026年度机场总结：客户端收敛、价格分层与信息透明化', '全面复盘2026年中文机场生态的关键变化，梳理用户最常遇到的宣传误区与避坑经验。',
    '回顾 2026 年，真正影响用户日常体验的并不是某一张夸张测速图，而是客户端生态的迭代、套餐定价口径的分化以及风险意识的普及。',
    `## 三个可观察的年度趋势
1. **客户端生态收敛**：桌面端 Clash Verge Rev 与 Mihomo 内核成为高频主流，移动端 sing-box、Hiddify、Karing 等跨平台方案普及加速。
2. **轻量套餐与年付折算并存**：越来越多服务商同时提供低门槛体验月付和高折算优惠的年付小流量档。
3. **用户更看重可核验信息**：读者对“编造测速图”“虚构好评”“隐藏推广关系”的辨识能力显著提升。`],
  ['annual/2026-review.md', '2026年度机场评测回顾：哪些评测指标真正有参考价值', '复盘2026年常见机场评测文章的盲区，教你区分有价值的实证方法与无意义的营销评分。',
    '很多所谓“年度评测”只贴一张单次瞬间测速图，忽略了测试时段、宽带环境、节点倍率和样本连续性。',
    `## 值得保留的 4 项参考标准
- 明确记录测试日期与信息核验日期
- 区分商业推广位与客观待核验项
- 拆解“月付原价”与“年付券后折算价”
- 指出产品局限与适用边界，而不是只写赞美词`],
  ['annual/2027-outlook.md', '2027机场推荐前瞻：理性选购与AI工具兼容成核心需求', '面向2027年的机场选购前瞻报告，重点讨论AI工具访问环境、分流规则、多端兼容与风险分散策略。',
    '迈入 2027 年，越来越多用户订阅服务的核心场景已经从单一网页浏览扩展到 **ChatGPT、Claude、Cursor、GitHub Copilot 等 AI 工作流**。',
    `## 2027 年选购的 4 个关键词
1. **低门槛验证**：先用月付体验档确认当地网络表现。
2. **AI 出口稳定性**：关注是否容易频繁跳区导致账号风控。
3. **分流规则友好**：国内服务（如 DeepSeek、常见国内站点）直连，节省流量与延迟。
4. **备选冗余**：重要工作场景建议同时保留主用与备用方案。`],
  ['annual/2027-buying-guide.md', '2027机场选购指南：从零到下单的完整决策路径', '2027年新手机场选购全流程指南，涵盖预算制定、需求匹配、客户端准备与付款前自查清单。',
    '如果你希望一次理清怎么选、买哪档、装什么软件，只需按以下四步推进。',
    `## 四步决策流程
1. **先确定流量档位**：文字/AI 为主选轻量档（如 45GB–60GB/月参考区间）；视频为主适当上调。
2. **先选短周期试错**：例如先用月付体验档测试自己所在宽带与手机蜂窝网络。
3. **提前装好官方客户端**：参照 [客户端官方资源中心](/clients/) 下载正版客户端。
4. **完成 6 项核查再付款**：核对周期、总价、倍率、重置日、设备数和售后渠道。`],
  ['annual/2027-price-trends.md', '2027机场价格趋势与选购思路：别再只盯着最低月价', '分析2027年机场套餐价格常见结构与优惠营销套路，教你按真实预算与使用率做决策。',
    '宣传海报里的“每月几元”通常来自年付、限定流量与优惠券叠加后的折算结果，并不代表任意月付都能拿到相同单价。',
    `## 理性预算分配建议
- **试错预算**：留给首月体验，优先关注低门槛月付（如边缘节点 15元/月限时体验档）。
- **长期预算**：验证稳定后，再通过 [每GB成本测算器](/pricing/cost-per-gb) 判断年付优惠是否真正划算。
- **风险底线**：避免将全年网络预算押注在尚未核验条款的服务商上。`]
]

for (const [file, title, desc, lead, body] of annualDocs) {
  add(file, `---
title: ${title}
description: ${desc}
category: 年度专题
lastVerified: ${TODAY}
---

# ${title}

${lead}

${body}

## 相关链接

- [2027年度机场推荐排行榜](/ranking/2027/)
- [套餐价格数据库](/pricing/)
- [评分规则与商业披露](/methodology)
`)
}

// =========================
// 5. TECHNOLOGY CLUSTER (8)
// =========================
const techDocs = [
  ['technology/index.md', '机场技术科普知识库：线路、倍率、协议与防伪指南', '系统整理机场技术科普文章，用通俗语言解释IPLC/IEPL、BGP、专线与中转、流量倍率、节点地区及常见协议基础。',
    '你不需要成为网络工程师才能选对机场，但理解这 7 个核心概念，足以帮你过滤掉大多数夸大宣传。',
    `- [IPLC 与 IEPL 专线有什么区别](/technology/iplc-vs-iepl)\n- [BGP 基础知识与多线接入](/technology/bgp-basics)\n- [专线与普通中转的区别](/technology/dedicated-vs-relay)\n- [流量倍率计费规则解释](/technology/traffic-multiplier)\n- [节点地区基础知识](/technology/node-regions)\n- [网络协议基础知识](/technology/protocol-basics)\n- [如何判断机场宣传资料是否可信](/technology/verify-marketing-claims)`],
  ['technology/iplc-vs-iepl.md', 'IPLC与IEPL有什么区别？一文看懂宣传名词与核验方法', '通俗拆解IPLC与IEPL内网专线的概念差异、常见宣传误区及普通用户的核验思路。',
    'IPLC（国际私有租用线路）与 IEPL（国际以太网专线）本质上都是企业级点对点跨境传输方案的简称，但在机场推广语境里常被泛化甚至滥用。',
    `## 核心概念对比

| 维度 | IPLC（概念） | IEPL（概念） |
| --- | --- | --- |
| 传输层定位 | 传统私有租用电路 | 基于以太网的专线形态 |
| 用户可否单凭名称判断真伪 | 否 | 否 |
| 实际选购关键 | 观察晚高峰稳定性、价格是否合理及是否有可核验依据 | 同左 |

## 常见误区
仅凭节点名称写了“IEPL”并不等于一定是高成本真专线；真正可靠的判断仍依赖于长期实际连通性与合理定价。`],
  ['technology/bgp-basics.md', 'BGP基础知识：为什么多线入口会影响跨网体验', '用通俗语言解释BGP边界网关协议的作用，理解电信、联通、移动跨网访问为何会产生延迟差异。',
    'BGP 是互联网自治系统之间交换路由信息的协议。对于普通用户而言，BGP 入口的价值通常体现在“电信、联通、移动宽带都能较快连到合适入口”。',
    `## 对选购的实际意义
- 如果你家里是移动宽带，单位是电信宽带，具备合理多线优化的入口通常波动更小。
- 但不同品牌对 BGP 的实现质量差异很大，依然需要用自己实际使用的网络做短周期测试。`],
  ['technology/dedicated-vs-relay.md', '专线和普通中转有什么区别？成本、稳定性与适用人群', '对比直连、普通中转与专线传输的基本差异，帮助用户理解套餐价格区间为何差异悬殊。',
    '理解“直连、中转、专线”三层常见结构，就能明白为什么不同套餐之间价格差距显著。',
    `## 三类架构通俗对照
1. **直连**：用户本地网络直接连接海外节点，易受跨网与晚高峰波动影响。
2. **中转**：先经国内或优化入口节点转发再出海，通常比纯直连更平稳。
3. **专线**：通过点对点租用链路跨境传输，成本较高，但同样需要警惕营销虚标。`],
  ['technology/traffic-multiplier.md', '流量倍率解释：为什么100GB套餐有时候用得很快', '详解机场流量倍率1x、0.5x、2x、5x的计算规则，避免在观看高清视频或下载大文件时误耗配额。',
    '流量倍率是套餐扣费系数：**扣除流量 = 实际传输流量 × 节点倍率**。',
    `## 实际算例
- 使用 **1x** 节点下载 2GB 文件 → 扣除 **2GB**
- 使用 **2x** 节点下载 2GB 文件 → 扣除 **4GB**
- 使用 **0.5x** 节点下载 2GB 文件 → 扣除 **1GB**

建议在日常使用 Clash Verge Rev、Shadowrocket 等客户端时，先看清节点名后缀的倍率标记，再决定是否用于大流量场景。`],
  ['technology/node-regions.md', '节点地区基础知识：香港、日本、新加坡、美国如何选', '介绍常见海外节点地区的地理延迟特点与AI/办公/流媒体选区思路。',
    '不同节点地区并不是“越贵越好”，而是要匹配你的地理位置与目标服务支持地区。',
    `## 常见地区特点参考
- **香港 / 台湾**：物理距离近，延迟通常较低；部分 AI 服务对地区有限制，使用前需确认官方支持列表。
- **日本 / 新加坡**：兼顾延迟与较多国际服务兼容性，常作为主力工作节点。
- **美国 / 欧洲**：物理延迟相对较高，但在部分 AI 工具、开发资源与海外站点访问中兼容性较好。`],
  ['technology/protocol-basics.md', '网络协议基础知识：SS、VMess、VLESS、Trojan与Hysteria2', '面向普通用户的常见代理协议科普，解释为什么需要搭配支持对应内核的新版客户端。',
    '新手不需要深入研究加密学细节，只需记住：**服务商使用的协议，必须被你安装的客户端内核支持**。',
    `## 常见协议与客户端搭配
- 现代图形客户端（如 **Clash Verge Rev** 基于 Mihomo、**Hiddify / Karing** 基于 sing-box、**v2rayN / v2rayNG**）已覆盖绝大多数常见新旧协议。
- 若导入订阅后提示部分节点不可用，优先检查客户端是否已更新至官方较新版本。`],
  ['technology/verify-marketing-claims.md', '如何判断机场宣传资料是否可信？6条实用防伪清单', '教你识破假测速图、虚构好评、伪造在线率与偷换年付折算价等常见机场宣传套路。',
    '当一份推广文案听起来“既无限便宜、又永不掉线、还全球秒开”时，通常值得停下来做 6 项交叉核验。',
    `## 6 条防伪核查清单
1. **有没有写清核验日期**：没有日期的截图和价格随时可能过期。
2. **是否区分月付原价与年付折算价**：只写“低至 X 元/月”却藏起年付条件的要警惕。
3. **有没有标注商业推广关系**：把推广位包装成“100% 客观实测第一”往往缺乏公信力。
4. **有没有编造精确假指标**：缺乏样本说明的“在线率 99.98%”不值得轻信。
5. **有没有真实可核对的官方入口**：警惕二次跳转、伪造下载包与山寨客户端。
6. **是否敢写清楚局限与风险**：诚实标注待核验项与局限性的资料通常更值得参考。`]
]

for (const [file, title, desc, lead, body] of techDocs) {
  add(file, `---
title: ${title}
description: ${desc}
category: 技术科普
lastVerified: ${TODAY}
---

# ${title}

${lead}

${body}

## 下一步阅读

- [2027年度机场推荐排行榜](/ranking/2027/)
- [客户端官方资源中心](/clients/)
- [常见问题 FAQ](/faq/)
`)
}

// =========================
// 6. CLIENTS CLUSTER (10)
// =========================
add('clients/index.md', `---
title: 客户端官方资源中心：Clash Verge Rev、Shadowrocket、v2rayN等10款工具
description: 汇总10款主流开源及正版代理客户端的官方地址、发布页、适用系统、内核说明与安装使用教程，绝不提供来历不明的第三方包。
category: 客户端中心
lastVerified: ${TODAY}
---

# 客户端官方资源中心

本站仅整理真实产品的官方仓库、文档与正规应用商店入口，**不托管也不伪造任何第三方安装包**，也绝不将开源工具冒充为本站自研产品。

<ToolDirectory type="clients" />
`)

const clientDetails = [
  ['clash-verge-rev', 'Clash Verge Rev', 'Windows / macOS / Linux', 'Mihomo (Clash Meta)', 'https://github.com/clash-verge-rev/clash-verge-rev/releases', '桌面端最推荐新手优先了解的活跃维护客户端，界面清晰、内置 Mihomo 内核。'],
  ['mihomo', 'Mihomo (Clash Meta)', 'Windows / macOS / Linux / Android / OpenWrt', 'Mihomo', 'https://github.com/MetaCubeX/mihomo/releases', 'MetaCubeX 维护的开源核心，广泛用于 Clash Verge Rev、FlClash 及各类软路由插件。'],
  ['shadowrocket', 'Shadowrocket（小火箭）', 'iOS / iPadOS / macOS (Apple Silicon)', 'Shadowrocket', 'https://apps.apple.com/us/app/shadowrocket/id932747118', 'iOS 生态经典付费工具，须通过非国区 App Store 正版购买下载，切勿轻信不明共享账号安装包。'],
  ['stash', 'Stash', 'iOS / iPadOS / macOS / tvOS', 'Rule-based Proxy', 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349', '苹果生态规则型代理工具，兼容 Clash YAML 配置思路，适合多设备苹果用户。'],
  ['v2rayn', 'v2rayN', 'Windows / Linux / macOS', 'Xray / sing-box', 'https://github.com/2dust/v2rayN/releases', '经典轻量的开源桌面客户端，节点管理直观，支持按需切换不同内核。'],
  ['v2rayng', 'v2rayNG', 'Android', 'Xray / v2fly', 'https://github.com/2dust/v2rayNG/releases', 'Android 平台装机量极高的开源客户端，配置直观、资源占用小。'],
  ['sing-box', 'sing-box', '全平台', 'sing-box', 'https://github.com/SagerNet/sing-box/releases', '跨平台通用代理核心及官方客户端，适合追求统一内核体验的进阶用户。'],
  ['hiddify', 'Hiddify', 'Windows / macOS / Linux / Android / iOS', 'sing-box', 'https://github.com/hiddify/hiddify-app/releases', '基于 sing-box 的现代化开源跨平台客户端，对多系统新手较友好。'],
  ['karing', 'Karing', 'Windows / macOS / Android / iOS', 'sing-box', 'https://github.com/KaringX/karing/releases', '支持多种订阅格式的跨平台客户端，界面直观并内置便捷分流控制。']
]

for (const [id, name, os, core, dl, intro] of clientDetails) {
  add(`clients/${id}.md`, `---
title: ${name} 官方下载、安装说明与适用系统指南
description: ${name}官方发布页入口、适用操作系统（${os}）、核心说明（${core}）、订阅导入步骤与常见问题解答。
category: 客户端中心
lastVerified: ${TODAY}
---

# ${name} 官方资源与使用指南

${intro}

| 项目 | 信息 |
| --- | --- |
| 产品名称 | ${name} |
| 适用系统 | ${os} |
| 底层内核 | ${core} |
| 官方发布/下载入口 | <a href="${dl}" target="_blank" rel="noopener noreferrer">前往官方发布页 ↗</a> |

## 安全下载提醒

1. 请务必核对跳转后的域名是否为官方 GitHub 仓库或官方应用商店。
2. 切勿通过搜索引擎广告下载捆绑木马的“中文破解版/高速版”。
3. 导入订阅前确认已从机场官方后台复制正确的订阅链接。

## 下一步教程

- [订阅链接导入与常见报错处理](/tutorials/import-subscription)
- [连接故障排查清单](/tutorials/troubleshooting-connection)
- [返回客户端官方资源中心](/clients/)
`)
}

// =========================
// 7. AI TOOLS CLUSTER (9)
// =========================
add('ai/index.md', `---
title: AI工具官方资源中心：ChatGPT、Claude、Gemini、Cursor等网络指南
description: 收录8款主流AI工具的官方网址、平台支持与网络连接注意事项，说明本站仅作导航与分流参考，非各AI工具官网。
category: AI工具库
lastVerified: ${TODAY}
---

# AI 工具官方资源中心

以下仅整理常用 AI 工具的**官方公开入口**与网络连接常见问题说明。本站为独立的机场推荐与资料研究中心，**不是任何 AI 工具的官方网站**。

<ToolDirectory type="ai" />
`)

const aiDetails = [
  ['chatgpt', 'ChatGPT', 'OpenAI', 'https://chatgpt.com/', '访问和登录对节点出口地区、IP 纯净度及账号环境一致性较敏感。遇人机验证循环时，可尝试切换到负载较低且支持服务的固定地区节点，并避免短时间内频繁跨国切换。'],
  ['claude', 'Claude', 'Anthropic', 'https://claude.ai/', 'Claude 对官方支持地区审核较为严格，建议固定使用稳定支持的地区节点，避免高频切换不同国家或使用过于拥挤的共享出口。'],
  ['gemini', 'Gemini', 'Google', 'https://gemini.google.com/', '使用 Gemini 需确保出口节点位于 Google 官方支持列表地区，并注意与 Google 账号常用地区设置尽量保持一致。'],
  ['deepseek', 'DeepSeek', 'DeepSeek', 'https://www.deepseek.com/', 'DeepSeek 面向中文生态友好，国内常规网络一般可直接访问。使用代理客户端时，建议将其官方域名配置为直连（DIRECT），既降低延迟也避免白白消耗套餐流量。'],
  ['perplexity', 'Perplexity', 'Perplexity AI', 'https://www.perplexity.ai/', 'Perplexity 聚焦带引用来源的 AI 检索。若遇验证码频繁弹出，通常与出口 IP 共享人数过多有关，可适当切换其他节点。'],
  ['github-copilot', 'GitHub Copilot', 'GitHub / Microsoft', 'https://github.com/features/copilot', '网页能正常打开不代表 VS Code / JetBrains 插件一定能连上。请核对编辑器代理设置或开启客户端 TUN 模式，确保插件请求同样正确分流。'],
  ['cursor', 'Cursor', 'Anysphere', 'https://www.cursor.com/', 'Cursor 桌面 IDE 在对话补全与模型调用时，有时对普通系统代理兼容性一般，建议在遇到连接超时时开启客户端 TUN 虚拟网卡模式排查。'],
  ['openai-tools', 'OpenAI 开发工具 / Codex', 'OpenAI', 'https://openai.com/api/', '终端命令行 CLI 工具与脚本默认未必读取系统代理，调用前请检查 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量，或启用客户端 TUN 模式统一接管流量。']
]

for (const [id, name, vendor, url, note] of aiDetails) {
  add(`ai/${id}.md`, `---
title: ${name} 官网入口与网络连接注意事项指南
description: ${name}（${vendor}）官方入口、常见连接异常排查与代理分流设置建议，非官方网站。
category: AI工具库
lastVerified: ${TODAY}
---

# ${name} 官方入口与网络连接指南

- **所属机构**：${vendor}
- **官方入口**：<a href="${url}" target="_blank" rel="noopener noreferrer">${url} ↗</a>
- **声明**：本站仅提供公开官方地址导航与网络排查参考，非 ${name} 官网。

## 网络连接与分流注意事项

${note}

## 常见排查步骤

1. 先确认目标工具是否在你当前出口节点所在的官方支持地区范围内。
2. 确认客户端分流规则是否已正确匹配相关域名。
3. 桌面端 IDE 或命令行工具连接失败时，重点排查系统代理与 TUN 模式差异。

## 相关延伸

- [返回 AI 工具官方目录](/ai/)
- [节点地区基础知识](/technology/node-regions)
- [连接故障排查清单](/tutorials/troubleshooting-connection)
`)
}

// =========================
// 8. TUTORIALS CLUSTER (9)
// =========================
const tutorialDocs = [
  ['tutorials/index.md', '机场使用教程与故障排查知识库：从购买到排障全流程', '汇总机场购买前核查、订阅导入、Clash Verge Rev配置、节点更新、连接排障与退款核验8篇实用教程。',
    '按新手从零上手的真实顺序编排，遇到具体问题时也可直接跳至对应排查篇目。',
    `1. [机场购买前 6 项必查清单](/tutorials/how-to-buy-airport)\n2. [订阅链接导入教程](/tutorials/import-subscription)\n3. [Clash Verge Rev 安装与配置指南](/tutorials/clash-verge-rev-guide)\n4. [配置文件使用说明](/tutorials/config-file-basics)\n5. [节点更新与订阅同步](/tutorials/update-nodes)\n6. [连接故障排查清单](/tutorials/troubleshooting-connection)\n7. [多设备兼容问题处理](/tutorials/device-compatibility)\n8. [退款与售后条款核验](/tutorials/refund-and-support)`],
  ['tutorials/how-to-buy-airport.md', '机场购买教程：付款前6项必查清单与试错顺序', '新手第一次购买机场服务前的完整核查步骤，涵盖周期、流量、倍率、客户端兼容与售后条款。',
    '在点击支付按钮前，花 2 分钟完成以下 6 项检查，能避开绝大多数新手踩坑。',
    `## 付款前 6 项必查
1. **周期核对**：确认自己买的是月付还是年付，切勿把折算月价看成实付总额。
2. **优惠条件核对**：若使用优惠券，确认实际应付金额与续费是否同价。
3. **流量与倍率**：看清每月流量、重置日及节点倍率说明。
4. **客户端支持**：确认是否支持你手头设备已安装的官方客户端。
5. **售后与工单**：查看退款条件与联系方式。
6. **短周期优先**：新用户先用低门槛月付验证体验，不急着锁年付。`],
  ['tutorials/import-subscription.md', '订阅链接导入教程：常见客户端一键导入与手动排查', '一步步教你如何安全复制机场订阅链接、导入客户端并处理拉取失败问题。',
    '订阅链接相当于你的专属节点清单密钥，**切勿公开发布到社交平台或贴吧**。',
    `## 标准导入步骤
1. 登录服务商官方后台，找到“订阅”或“导入客户端”区域。
2. 复制对应客户端格式（Clash / Mihomo / sing-box / 通用订阅）的链接。
3. 打开客户端的“配置 / Profiles”页面，粘贴链接并保存更新。
4. 更新成功后切换到节点列表，先选择延迟正常且倍率清晰的节点进行测试。

## 拉取失败常见原因
- 本机时间不准确（请开启系统自动校准时间）。
- 订阅地址复制时混入了多余空格或换行。
- 所在网络临时屏蔽了订阅域，可切换手机热点重试。`],
  ['tutorials/clash-verge-rev-guide.md', 'Clash Verge Rev 安装与基础配置教程（2027版）', '面向Windows与macOS新手的Clash Verge Rev官方下载、订阅导入、规则模式与TUN开关说明。',
    'Clash Verge Rev 是目前桌面端最受新手欢迎的开源图形客户端之一，内置 Mihomo 内核。',
    `## 4 步上手
1. 前往 [Clash Verge Rev 官方发布页](/clients/clash-verge-rev) 下载对应系统安装包（注意区分 Windows x64 与 macOS Apple Silicon / Intel）。
2. 安装后进入“订阅”，粘贴机场订阅链接并点击导入。
3. 在“代理”页面选中“规则模式（Rule）”，确保国内站点直连。
4. 在“设置”中按需开启“系统代理”；若遇到 IDE 或终端工具不走代理，再开启“TUN 模式”。`],
  ['tutorials/config-file-basics.md', '配置文件使用说明：规则模式、全局模式与直连模式区别', '用通俗例子讲清规则模式、全局模式与直连模式的差异，避免误开全局导致国内网速变慢与流量暴涨。',
    '新手日常使用推荐 95% 的时间保持在 **规则模式（Rule）**。',
    `| 模式 | 作用说明 | 适用场景 |
| --- | --- | --- |
| 规则模式（Rule） | 按域名/IP 规则分流，国内直连、海外走节点 | 日常推荐默认模式 |
| 全局模式（Global） | 几乎所有流量都走所选节点 | 仅用于临时排查规则问题 |
| 直连模式（Direct） | 所有流量直接走本地网络 | 临时停用代理时使用 |`],
  ['tutorials/update-nodes.md', '节点更新与订阅同步：为什么需要定期刷新订阅', '解释节点IP变更与维护后为什么必须更新订阅，并给出自动更新频率设置建议。',
    '当发现“突然大面积节点超时但官网公告正常”时，第一时间尝试**手动更新订阅**。',
    `## 建议操作
- 在客户端设置中启用“自动更新订阅”，间隔建议设为 24 小时。
- 若手动更新仍报错，重新登录服务商官网确认订阅地址是否已重置或套餐是否到期。`],
  ['tutorials/troubleshooting-connection.md', '机场连接故障排查清单：按顺序定位90%的断连问题', '遇到节点连不上、网页打不开、延迟显示timeout时的系统化排查流程。',
    '出现断连时不要盲目卸载重装，按以下 6 步从简到繁排查效率最高。',
    `1. **检查套餐状态**：确认未到期、流量未耗尽。
2. **校准系统时间**：误差超过 1–2 分钟可能导致加密协议握手失败。
3. **更新订阅**：排除节点入口变更。
4. **切换网络环境**：用手机热点对比家庭宽带，判断是否本地网络限制。
5. **检查浏览器/系统代理冲突**：同时打开多个代理软件或浏览器插件会互相抢端口。
6. **区分规则 vs 全局**：规则失效时临时切全局验证节点本身是否连通。`],
  ['tutorials/device-compatibility.md', '多设备兼容问题：Windows、macOS、iOS与Android协同建议', '说明不同操作系统下客户端选型、订阅格式兼容与同时在线设备数注意事项。',
    '很多用户电脑能用但手机不行，通常不是机场坏了，而是**系统差异或订阅格式不匹配**。',
    `## 各平台常规选型
- **Windows / macOS**：Clash Verge Rev、v2rayN、Hiddify
- **iOS / iPadOS**：Shadowrocket、Stash、Karing（非国区 App Store 正版获取）
- **Android**：v2rayNG、Hiddify、Karing

同时记得核对套餐允许的**最大在线设备数**，避免多台设备同时连接触发风控。`],
  ['tutorials/refund-and-support.md', '退款与售后核验：购买前如何判断服务商售后边界', '提醒用户在付费前如何核对退款政策、工单入口与争议处理边界，减少消费纠纷。',
    '大多数机场类订阅服务属于虚拟数字化消耗品，一旦流量产生往往不支持无理由全额退款。',
    `## 购买前确认 3 点
1. 是否有清晰的工单系统或官方公告渠道。
2. 是否写明“体验套餐是否可退”与“年付中途停用如何处理”。
3. 留存订单截图与交易时间，方便出现故障时提交具体复现信息。`]
]

for (const [file, title, desc, lead, body] of tutorialDocs) {
  add(file, `---
title: ${title}
description: ${desc}
category: 教程与排障
lastVerified: ${TODAY}
---

# ${title}

${lead}

${body}

## 相关入口

- [客户端官方资源中心](/clients/)
- [常见问题 FAQ](/faq/)
- [2027年度机场推荐排行榜](/ranking/2027/)
`)
}

// =========================
// 9. FAQ CLUSTER (4)
// =========================
add('faq/index.md', `---
title: 机场推荐常见问题 FAQ 总览
description: 汇总围绕机场推荐选购、边缘节点套餐口径、流量倍率、客户端安装与AI工具使用的真实高频问答。
category: FAQ
lastVerified: ${TODAY}
---

# 机场推荐常见问题 FAQ 总览

本站 FAQ 按用户真实搜索意图拆分为三个专题，避免机械重复：

- [选购与排行榜 FAQ](/faq/buying)
- [套餐、价格与优惠券 FAQ](/faq/pricing)
- [客户端与 AI 工具 FAQ](/faq/clients-and-ai)
`)

add('faq/buying.md', `---
title: 选购与排行榜 FAQ：怎么选才不踩坑
description: 解答2027机场推荐排序依据、商业披露原则、待核验字段含义与新手试错策略等常见问题。
category: FAQ
lastVerified: ${TODAY}
---

# 选购与排行榜 FAQ

### 1. 本站排行榜是纯商业广告吗？
不是。边缘节点（EdgeNova）为本站唯一重点商业主推合作方，所有商业关系与推广链接（\`rel="sponsored"\`）均透明披露；对于尚未核实的测速、在线率与价格，我们统一标为“待核验”，不会编造数据。

### 2. 为什么有些品牌标为 B 级？
B 级仅代表该品牌当前已建档但公开可核对字段较少（例如固定报价、倍率规则待补齐），**不代表**对其实际速度做负面定论。

### 3. 新手应该直接按排名第 1 买年付吗？
不建议。任何时候都应先用最短周期（如月付体验档）验证本地网络与客户端体验。
`)

add('faq/pricing.md', `---
title: 套餐、价格与优惠券 FAQ
description: 解答边缘节点15元/月与约5.9元/月区别、优惠码说明、流量倍率及年付折算口径等常见问题。
category: FAQ
lastVerified: ${TODAY}
---

# 套餐、价格与优惠券 FAQ

### 1. 边缘节点 15元/月 体验月付是最低价吗？
不是。**限时体验月付（15元/月）** 的定位是新用户低门槛短周期验证；**年付优惠套餐（每月45GB，折算约5.9元/月）** 的折算月均价更低，但前提是选择年付周期并使用优惠券。

### 2. 为什么页面上不直接写一个优惠码？
因为当前官方尚未提供具体可用优惠码，本站严禁自行编造假代码误导读者。下单时请以官网实时结账页为准。

### 3. 如何快速比较两款不同周期的套餐？
直接使用本站免费的 [每GB成本测算器](/pricing/cost-per-gb) 输入实付总价、周期月数与每月流量即可。
`)

add('faq/clients-and-ai.md', `---
title: 客户端与 AI 工具使用 FAQ
description: 解答Clash Verge Rev、Shadowrocket、v2rayN下载来源以及ChatGPT、Claude、Cursor常见网络异常处理问题。
category: FAQ
lastVerified: ${TODAY}
---

# 客户端与 AI 工具使用 FAQ

### 1. 去哪里下载正版客户端？
请只从官方 GitHub Releases 或正规 App Store 下载，本站 [客户端官方资源中心](/clients/) 已统一整理 10 款主流客户端官方入口。

### 2. 为什么网页能打开 ChatGPT，但 Cursor 或终端 CLI 连不上？
常见原因是 IDE 插件或终端未走系统代理。可在桌面客户端内开启 TUN 虚拟网卡模式，或在终端设置代理环境变量后重试。

### 3. 访问 DeepSeek 需要开代理吗？
通常不需要。建议在客户端规则中将 DeepSeek 官方域名设为直连（DIRECT），减少延迟并节省套餐流量。
`)

console.log(`Generated ${count} markdown pages across all clusters.`)
