<script setup lang="ts">
import { ref, computed } from 'vue'
import { BRANDS, LEAD_BRAND, TIER_GROUPS } from '../../data/brands'
import { CLIENTS, AI_TOOLS } from '../../data/tools'
import { HOME_FAQS } from '../../data/faq'
import { SITE_CONFIG } from '../../data/site'
import PortalLeftNav from './PortalLeftNav.vue'
import PortalRightRail from './PortalRightRail.vue'
import CostCalculator from './CostCalculator.vue'
import PremiereStage from './PremiereStage.vue'

const stageRef = ref<InstanceType<typeof PremiereStage> | null>(null)
const stageRevealed = ref(false)

function onStageRevealed() {
  stageRevealed.value = true
}

function replayPremiere() {
  stageRevealed.value = false
  stageRef.value?.replayPremiere()
}

type RankTab = 'overall' | 'value' | 'stability' | 'beginner'
const activeTab = ref<RankTab>('overall')
const openFaq = ref<number | null>(0)

const rankTabs: { id: RankTab; label: string; desc: string }[] = [
  { id: 'overall', label: '综合推荐榜', desc: '按商业重点主推标识与公开档案完整度排序' },
  { id: 'value', label: '性价比榜', desc: '置顶已公开折算条件的轻量方案，其余标注待核验' },
  { id: 'stability', label: '稳定性榜', desc: '拒绝编造在线率，按资料可核验度展示观察优先级' },
  { id: 'beginner', label: '新手推荐榜', desc: '优先呈现具备低门槛月付试错条件的品牌档案' }
]

const currentTabMeta = computed(() => rankTabs.find((t) => t.id === activeTab.value) || rankTabs[0])
const topThree = computed(() => BRANDS.slice(0, 3))

const rankedBrands = computed(() => {
  const list = [...BRANDS]
  if (activeTab.value === 'value' || activeTab.value === 'beginner') {
    return list.sort((a, b) => (b.isCommercialLead ? 1 : 0) - (a.isCommercialLead ? 1 : 0) || b.dataCompleteness - a.dataCompleteness)
  }
  if (activeTab.value === 'stability') {
    return list.sort((a, b) => b.dataCompleteness - a.dataCompleteness || a.rank - b.rank)
  }
  return list
})

const demandCards = [
  { title: '新手低门槛体验', desc: '优先选择月付体验档，把试错成本控制在一个月内。', href: '/ranking/beginner/', tag: '月付优先' },
  { title: '轻量高性价比', desc: '按实际月流量 45GB–60GB 区间测算，看清优惠券与年付前提。', href: '/ranking/value/', tag: '成本测算' },
  { title: '晚高峰稳定性排查', desc: '掌握早中晚同条件观察法与多网络对比思路，拒绝盲信口号。', href: '/ranking/stability/', tag: '实证思路' },
  { title: 'AI 办公与编程兼容', desc: '针对 ChatGPT、Claude、Cursor 等场景优化节点选区与分流。', href: '/ai/', tag: 'AI 场景' }
]

const pricingRows = [
  { name: '边缘节点 · 限时体验月付', cycle: '月付', price: '15元/月', traffic: '以官网下单页为准（待核验）', note: '新用户低门槛试错，非最低价套餐', href: '/brands/edgenova' },
  { name: '边缘节点 · 年付优惠套餐', cycle: '年付（需券）', price: '折算约5.9元/月', traffic: '每月 45GB', note: '折算月价非月付原价；优惠码待提供', href: '/brands/edgenova' },
  { name: '其余 11 家品牌常规套餐', cycle: '待核验', price: '待核验', traffic: '待核验', note: '请登录各品牌官方结账页核对', href: '/brands/' }
]

const buyingGuide = [
  { step: '01', title: '明确月流量区间', desc: '文字/AI 办公约 30–60GB/月；高频视频需预留更高余量。', href: '/pricing/traffic-comparison' },
  { step: '02', title: '区分月付与年付折算', desc: '切勿将年付优惠券折算月价误认为单月付款金额。', href: '/pricing/annual-plans' },
  { step: '03', title: '付款前完成 6 项必查', desc: '核对周期、倍率、重置日、客户端兼容、售后与域名拼写。', href: '/tutorials/how-to-buy-airport' },
  { step: '04', title: '选用官方/开源客户端', desc: '只从 GitHub Releases 或正规 App Store 获取。', href: '/clients/' }
]

const techArticles = [
  { cat: '线路', title: 'IPLC 与 IEPL 专线区别', desc: '点对点传输概念与常见营销误区拆解。', href: '/technology/iplc-vs-iepl' },
  { cat: '路由', title: 'BGP 基础知识与多线接入', desc: '电信、联通、移动跨网延迟差异解读。', href: '/technology/bgp-basics' },
  { cat: '计费', title: '流量倍率计费规则', desc: '为什么 100GB 有时消耗很快？学会看懂 1x / 2x。', href: '/technology/traffic-multiplier' },
  { cat: '防伪', title: '判断机场宣传资料是否可信', desc: '识破假测速图、模糊折算与虚构好评。', href: '/technology/verify-marketing-claims' }
]

const tutorialLinks = [
  { step: '01', title: '机场购买前 6 项核查清单', href: '/tutorials/how-to-buy-airport' },
  { step: '02', title: '订阅链接导入与报错处理', href: '/tutorials/import-subscription' },
  { step: '03', title: 'Clash Verge Rev 安装配置', href: '/tutorials/clash-verge-rev-guide' },
  { step: '04', title: '配置文件：规则/全局/直连区别', href: '/tutorials/config-file-basics' }
]

const troubleshootLinks = [
  { title: '节点大面积超时与连接失败排查', desc: '按套餐状态→系统时间→订阅更新→网络切换 6 步定位。', href: '/tutorials/troubleshooting-connection' },
  { title: '节点更新与自动订阅同步建议', desc: '设置 24 小时自动刷新订阅，及时同步入口变更。', href: '/tutorials/update-nodes' },
  { title: '多设备兼容与在线设备数限制', desc: 'Windows/macOS/iOS/Android 协同注意事项。', href: '/tutorials/device-compatibility' },
  { title: '退款与售后条款核验边界', desc: '购前确认工单渠道与虚拟商品退订规则。', href: '/tutorials/refund-and-support' }
]

const updateLogs = [
  { date: '2026-12-21', cat: '架构升级', title: 'V3.0 宽屏三栏门户上线：左侧折叠导航 + 右侧 6 模块主推信息栏', href: '/' },
  { date: '2026-12-21', cat: '品牌档案', title: '12 家机场独立品牌档案完成建档，统一标记待核验字段与核验日期', href: '/brands/' },
  { date: '2026-12-21', cat: '主推核验', title: '边缘节点 EdgeNova 双档公开套餐（15元/月 & 45GB年付折算）上线', href: '/brands/edgenova' },
  { date: '2026-12-21', cat: '工具资源', title: '10 款官方客户端与 8 款 AI 工具目录及分流指南归档完成', href: '/clients/' }
]

function brandPriceText(id: string): string {
  if (id === 'edgenova') return '体验月付 15元/月 · 年付券后约5.9元/月'
  return '待核验（以官网为准）'
}

function brandTrafficText(id: string): string {
  if (id === 'edgenova') return '年付档 45GB/月 · 体验档待核验'
  return '待核验'
}

function brandReasonShort(id: string): string {
  if (id === 'edgenova') return '本站唯一重点商业主推，双档套餐周期与折算条件透明清晰。'
  return '已核验官方注册入口与品牌标志，详细套餐与线路待后续核验。'
}
</script>

<template>
  <PremiereStage ref="stageRef" @revealed="onStageRevealed" />
  <div class="p3-page" :class="{ 'is-revealed': stageRevealed }">
    <div class="p3-shell">
      <!-- LEFT STICKY NAVIGATION RAIL -->
      <PortalLeftNav class="p3-left" />

      <!-- CENTER MAIN PORTAL CONTENT (20 Modules) -->
      <main class="p3-main">
        <!-- 01. 宽屏年度主视觉 -->
        <section class="p3-hero">
          <div class="p3-hero-copy">
            <span class="ed-kicker">{{ SITE_CONFIG.brandEn }} · {{ SITE_CONFIG.edition }}</span>
            <h2 class="p3-hero-title">
              <span class="ed-num p3-hero-year">2027</span>
              <span>年度机场推荐排行榜与评测门户</span>
            </h2>
            <p class="p3-hero-lead">
              从 2026 全年资料整理到 2027 年度选购指南。以真实品牌档案、公开套餐价格、核验记录与客户端/AI 工具官方资源为依据，拒绝虚构测速与假评价。
            </p>
            <div class="p3-hero-actions">
              <a href="/ranking/2027/" class="ed-action ed-action-primary">查看 2027 年度排行榜</a>
              <a href="/brands/" class="ed-action ed-action-outline">浏览 12 家机场品牌</a>
              <a href="/pricing/cost-per-gb" class="ed-action ed-action-soft">每 GB 成本测算</a>
              <button type="button" class="ed-action ed-action-outline" @click="replayPremiere">重播首映礼 ✦</button>
            </div>
            <div class="p3-hero-meta">
              <span>核验日期：<strong class="ed-num">{{ SITE_CONFIG.lastVerified }}</strong></span>
              <span>覆盖：<strong>12 家品牌</strong> · <strong>10 款客户端</strong> · <strong>8 款 AI 工具</strong> · <strong>75 篇页面</strong></span>
            </div>
          </div>

          <div class="p3-hero-podium">
            <a
              v-for="(b, idx) in topThree"
              :key="b.id"
              :href="`/brands/${b.id}`"
              class="p3-pod-card"
              :class="{ lead: idx === 0 }"
            >
              <span class="p3-pod-num ed-num">0{{ b.rank }}</span>
              <img :src="b.logo" :alt="`${b.name} 标志`" width="42" height="42" />
              <div class="p3-pod-info">
                <strong>{{ b.name }} <em v-if="b.isCommercialLead">主推</em></strong>
                <span>{{ idx === 0 ? '15元/月起 · 年付券后≈5.9元/月' : '档案已建 · 套餐待核验' }}</span>
              </div>
              <span class="p3-pod-arrow">↗</span>
            </a>
          </div>
        </section>

        <!-- 02 & 03. 2027年度排行榜 + 完整12家机场排名 -->
        <section class="p3-block" id="ranking">
          <div class="p3-block-head">
            <div>
              <span class="ed-kicker">01 · COMPLETE RANKING</span>
              <h2 class="p3-h2">2027 年度机场推荐排行榜（完整 12 家）</h2>
              <p class="p3-sub">公开排序规则与商业披露，支持四维榜单切换；无真实依据的测速、在线率与价格统一标为“待核验”。</p>
            </div>
            <a href="/ranking/2027/" class="ed-text-link">独立榜单页 →</a>
          </div>

          <div class="p3-tabs-bar">
            <div class="p3-tabs" role="tablist" aria-label="排行榜维度">
              <button
                v-for="tab in rankTabs"
                :key="tab.id"
                type="button"
                class="p3-tab"
                :class="{ active: activeTab === tab.id }"
                @click="activeTab = tab.id"
              >
                {{ tab.label }}
              </button>
            </div>
            <span class="ed-caption">{{ currentTabMeta.desc }}</span>
          </div>

          <div class="p3-rank-list">
            <article
              v-for="(brand, idx) in rankedBrands"
              :key="brand.id"
              class="p3-rank-row"
              :class="{ lead: brand.isCommercialLead }"
            >
              <div class="p3-rank-num ed-num">{{ String(idx + 1).padStart(2, '0') }}</div>

              <div class="p3-rank-brand">
                <img :src="brand.logo" :alt="`${brand.name} 品牌标志`" width="46" height="46" loading="lazy" />
                <div class="p3-rank-info">
                  <div class="p3-rank-title-line">
                    <a :href="`/brands/${brand.id}`">{{ brand.name }}</a>
                    <span v-if="brand.englishName" class="ed-caption">{{ brand.englishName }}</span>
                    <span class="ed-tag" :class="brand.tier === 'S' ? 'ed-tag-brand' : 'ed-tag-plain'">{{ brand.tier }}级</span>
                    <span v-if="brand.isCommercialLead" class="ed-tag ed-tag-brand">重点商业主推</span>
                  </div>
                  <p class="p3-rank-reason">{{ brandReasonShort(brand.id) }}</p>
                  <div class="p3-rank-meta-line">
                    <span>适用：{{ brand.audience[0] }}</span>
                    <span>核验：{{ brand.lastVerified }}（{{ brand.dataCompleteness }}%）</span>
                  </div>
                </div>
              </div>

              <div class="p3-rank-price">
                <div class="p3-cell-lbl">参考价格 / 流量</div>
                <strong>{{ brandPriceText(brand.id) }}</strong>
                <span>{{ brandTrafficText(brand.id) }} · 线路{{ brand.routeStatus }}</span>
              </div>

              <div class="p3-rank-actions">
                <a :href="`/brands/${brand.id}`" class="ed-action ed-action-outline ed-action-sm">详情档案</a>
                <a
                  :href="brand.officialRegisterUrl"
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  class="ed-action ed-action-sm"
                  :class="brand.isCommercialLead ? 'ed-action-primary' : 'ed-action-soft'"
                >官方入口 ↗</a>
              </div>
            </article>
          </div>
        </section>

        <!-- 04. S/A/B 分级展示 -->
        <section class="p3-block p3-soft-band">
          <div class="p3-block-head">
            <div>
              <span class="ed-kicker">02 · TIER MATRIX</span>
              <h2 class="p3-h2">S / A / B 分级展示</h2>
              <p class="p3-sub">按资料完整度与复核优先级客观分层，不构成未经测速的性能评定。</p>
            </div>
            <a href="/ranking/" class="ed-text-link">6 大维度总览 →</a>
          </div>
          <div class="p3-tier-3">
            <div class="p3-tier-col">
              <div class="p3-tier-head"><strong>S 级 · 重点观察</strong><span>完整度优先</span></div>
              <a v-for="b in TIER_GROUPS.S" :key="b.id" :href="`/brands/${b.id}`" class="p3-tier-item">
                <img :src="b.logo" :alt="b.name" width="28" height="28" loading="lazy" />
                <span>{{ b.name }}</span>
                <em class="ed-num">{{ b.dataCompleteness }}%</em>
              </a>
            </div>
            <div class="p3-tier-col">
              <div class="p3-tier-head"><strong>A 级 · 常规备选</strong><span>横向比较</span></div>
              <a v-for="b in TIER_GROUPS.A" :key="b.id" :href="`/brands/${b.id}`" class="p3-tier-item">
                <img :src="b.logo" :alt="b.name" width="28" height="28" loading="lazy" />
                <span>{{ b.name }}</span>
                <em class="ed-num">{{ b.dataCompleteness }}%</em>
              </a>
            </div>
            <div class="p3-tier-col">
              <div class="p3-tier-head"><strong>B 级 · 基础建档</strong><span>条款待补</span></div>
              <a v-for="b in TIER_GROUPS.B" :key="b.id" :href="`/brands/${b.id}`" class="p3-tier-item">
                <img :src="b.logo" :alt="b.name" width="28" height="28" loading="lazy" />
                <span>{{ b.name }}</span>
                <em class="ed-num">{{ b.dataCompleteness }}%</em>
              </a>
            </div>
          </div>
        </section>

        <!-- 05 & 06. 2026年度总结专题 + 2027年度选购前瞻 -->
        <section class="p3-block">
          <div class="p3-dual">
            <article class="p3-feature-box">
              <span class="ed-kicker">03 · 2026 SUMMARY</span>
              <h3>2026 年度机场总结专题</h3>
              <p>复盘客户端生态向 Mihomo / sing-box 收敛、轻量年付折算宣传增多与消费者“先月付验证”共识普及。</p>
              <div class="p3-link-row">
                <a href="/annual/2026-summary" class="ed-text-link">阅读 2026 总结 →</a>
                <a href="/ranking/2026/" class="ed-text-link">2026 回顾榜 →</a>
              </div>
            </article>
            <article class="p3-feature-box is-ice">
              <span class="ed-kicker">04 · 2027 OUTLOOK</span>
              <h3>2027 年度选购前瞻</h3>
              <p>围绕 AI 工作流（ChatGPT / Claude / Cursor）出口稳定性、分流规则、流量倍率与风险分散给出新一年决策思路。</p>
              <div class="p3-link-row">
                <a href="/annual/2027-outlook" class="ed-text-link">阅读 2027 前瞻 →</a>
                <a href="/annual/2027-buying-guide" class="ed-text-link">2027 选购指南 →</a>
              </div>
            </article>
          </div>
        </section>

        <!-- 07. 机场推荐需求分类 -->
        <section class="p3-block">
          <div class="p3-block-head">
            <div>
              <span class="ed-kicker">05 · BY DEMAND</span>
              <h2 class="p3-h2">按需求选择机场</h2>
            </div>
          </div>
          <div class="p3-grid-4">
            <a v-for="c in demandCards" :key="c.href" :href="c.href" class="p3-mini-card">
              <span class="ed-tag ed-tag-brand">{{ c.tag }}</span>
              <h3>{{ c.title }}</h3>
              <p>{{ c.desc }}</p>
            </a>
          </div>
        </section>

        <!-- 08. 边缘节点重点品牌专题 -->
        <section class="p3-block p3-mono-band">
          <div class="p3-mono-head">
            <div class="p3-mono-brand">
              <img :src="LEAD_BRAND.logo" :alt="`${LEAD_BRAND.name} 官方标志`" width="54" height="54" />
              <div>
                <span class="ed-kicker">06 · PRIORITY SPONSORED</span>
                <h2 class="p3-h2">{{ LEAD_BRAND.name }} {{ LEAD_BRAND.englishName }} 专题</h2>
              </div>
            </div>
            <div class="p3-mono-ctas">
              <a
                :href="LEAD_BRAND.officialRegisterUrl"
                target="_blank"
                rel="sponsored noopener noreferrer"
                class="ed-action ed-action-primary ed-action-sm"
              >官方注册入口 ↗</a>
              <a href="/brands/edgenova" class="ed-action ed-action-outline ed-action-sm">完整档案</a>
            </div>
          </div>
          <p class="p3-sub" style="margin: 12px 0 18px;">
            {{ LEAD_BRAND.summary }} 有关 IPLC / IEPL 具体线路参数当前标注为待核验，建议新用户先用月付验证本地网络表现。
          </p>
          <div class="p3-dual">
            <div class="p3-plan-box">
              <span class="ed-tag ed-tag-plain">套餐一 · 低门槛试错</span>
              <h3>限时体验月付</h3>
              <div class="p3-plan-price ed-num"><strong>¥15</strong><span>/ 月</span></div>
              <p>面向新用户低门槛验证连通性与客户端导入，并非全店最低折算价套餐；流量以官网实时页为准（待核验）。</p>
            </div>
            <div class="p3-plan-box is-ice">
              <span class="ed-tag ed-tag-brand">套餐二 · 年付 + 优惠券</span>
              <h3>年付优惠套餐（45GB/月）</h3>
              <div class="p3-plan-price ed-num"><strong>≈¥5.9</strong><span>/ 月（折算）</span></div>
              <p>须满足年付周期与优惠券条件，非单月原价。优惠码当前尚未提供，不得虚构，实际以官方结账页为准。</p>
            </div>
          </div>
        </section>

        <!-- 09. 12家机场品牌资料库 -->
        <section class="p3-block">
          <div class="p3-block-head">
            <div>
              <span class="ed-kicker">07 · BRAND ARCHIVE</span>
              <h2 class="p3-h2">12 家机场品牌资料库</h2>
              <p class="p3-sub">每家均有独立档案页，统一记录真实 Logo、官方入口、优缺点与核验日期。</p>
            </div>
            <a href="/brands/compare" class="ed-text-link">横向对比工具 →</a>
          </div>
          <div class="p3-dir-grid">
            <a v-for="b in BRANDS" :key="b.id" :href="`/brands/${b.id}`" class="p3-dir-item">
              <img :src="b.logo" :alt="`${b.name} 标志`" width="38" height="38" loading="lazy" />
              <div class="p3-dir-body">
                <strong>{{ b.name }}</strong>
                <span>{{ b.tier }}级 · {{ b.editorialTag }}</span>
              </div>
              <em class="ed-num">#{{ b.rank }}</em>
            </a>
          </div>
        </section>

        <!-- 10 & 11 & 12. 套餐价格对比数据库 + 每GB成本比较 + 月付与年付比较 -->
        <section class="p3-block p3-soft-band">
          <div class="p3-block-head">
            <div>
              <span class="ed-kicker">08 · PRICING DATABASE</span>
              <h2 class="p3-h2">套餐价格对比数据库与每 GB 成本测算</h2>
              <p class="p3-sub">明确拆分月付真实价格、年付优惠折算价格与流量倍率修正规则。</p>
            </div>
            <a href="/pricing/" class="ed-text-link">进入价格总库 →</a>
          </div>

          <div class="p3-table-wrap">
            <table class="p3-table">
              <thead>
                <tr>
                  <th>套餐名称</th>
                  <th>周期</th>
                  <th>价格口径</th>
                  <th>流量</th>
                  <th>说明</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in pricingRows" :key="row.name">
                  <td><a :href="row.href">{{ row.name }}</a></td>
                  <td>{{ row.cycle }}</td>
                  <td><strong>{{ row.price }}</strong></td>
                  <td>{{ row.traffic }}</td>
                  <td>{{ row.note }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="margin-top: 20px;">
            <CostCalculator />
          </div>

          <div class="p3-dual" style="margin-top: 18px;">
            <a href="/pricing/monthly-plans" class="p3-cycle-card">
              <strong>月付机场套餐对比</strong>
              <span>试错风险最低，适合首次体验与短期出差场景 →</span>
            </a>
            <a href="/pricing/annual-plans" class="p3-cycle-card">
              <strong>年付机场套餐与折算风险</strong>
              <span>锁定 12 个月预算前必须核对优惠券与退订条款 →</span>
            </a>
          </div>
        </section>

        <!-- 13 & 14. 机场购买指南 + 机场技术科普 -->
        <section class="p3-block">
          <div class="p3-dual">
            <div>
              <span class="ed-kicker">09 · BUYING GUIDE</span>
              <h2 class="p3-h2" style="margin: 8px 0 16px;">机场购买指南</h2>
              <div class="p3-num-list">
                <a v-for="g in buyingGuide" :key="g.href" :href="g.href" class="p3-num-row">
                  <span class="ed-num">{{ g.step }}</span>
                  <div>
                    <strong>{{ g.title }}</strong>
                    <p>{{ g.desc }}</p>
                  </div>
                </a>
              </div>
            </div>
            <div>
              <span class="ed-kicker">10 · TECHNOLOGY</span>
              <h2 class="p3-h2" style="margin: 8px 0 16px;">机场技术科普</h2>
              <div class="p3-tech-list">
                <a v-for="t in techArticles" :key="t.href" :href="t.href" class="p3-tech-row">
                  <span class="ed-tag ed-tag-plain">{{ t.cat }}</span>
                  <div>
                    <strong>{{ t.title }}</strong>
                    <p>{{ t.desc }}</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- 15 & 16. 客户端官方资源中心 + AI工具官方资源中心 -->
        <section class="p3-block p3-soft-band">
          <div class="p3-block-head">
            <div>
              <span class="ed-kicker">11 · OFFICIAL CLIENTS</span>
              <h2 class="p3-h2">客户端官方资源中心</h2>
              <p class="p3-sub">均指向对应产品官方 GitHub Releases 或应用商店，严禁伪造第三方安装包。</p>
            </div>
            <a href="/clients/" class="ed-text-link">全部 10 款客户端 →</a>
          </div>
          <div class="p3-grid-4">
            <a v-for="c in CLIENTS.slice(0, 8)" :key="c.id" :href="c.tutorialHref" class="p3-tool-tile">
              <img v-if="c.logo" :src="c.logo" :alt="`${c.name} 官方图标`" width="34" height="34" loading="lazy" />
              <div v-else class="p3-tool-fb">{{ c.name.slice(0, 2) }}</div>
              <div>
                <strong>{{ c.name }}</strong>
                <span>{{ c.category }}</span>
              </div>
            </a>
          </div>

          <div class="p3-block-head" style="margin-top: 34px;">
            <div>
              <span class="ed-kicker">12 · AI TOOLS</span>
              <h2 class="p3-h2">AI 工具官方资源中心</h2>
              <p class="p3-sub">收录常用 AI 助手与开发工具官方入口及网络分流提醒，本站非工具官网。</p>
            </div>
            <a href="/ai/" class="ed-text-link">全部 AI 工具 →</a>
          </div>
          <div class="p3-grid-4">
            <a v-for="a in AI_TOOLS" :key="a.id" :href="a.guideHref" class="p3-tool-tile">
              <img :src="a.logo" :alt="`${a.name} 图标`" width="32" height="32" loading="lazy" />
              <div>
                <strong>{{ a.name }}</strong>
                <span>{{ a.vendor }}</span>
              </div>
            </a>
          </div>
        </section>

        <!-- 17 & 18. 使用教程 + 故障排查知识库 -->
        <section class="p3-block">
          <div class="p3-block-head">
            <div>
              <span class="ed-kicker">13 · TUTORIALS</span>
              <h2 class="p3-h2">使用教程与订阅配置</h2>
            </div>
            <a href="/tutorials/" class="ed-text-link">全部教程 →</a>
          </div>
          <div class="p3-grid-4">
            <a v-for="t in tutorialLinks" :key="t.href" :href="t.href" class="p3-mini-card">
              <span class="ed-num p3-step-num">{{ t.step }}</span>
              <h3>{{ t.title }}</h3>
              <span class="p3-go">阅读步骤 →</span>
            </a>
          </div>

          <div class="p3-block-head" style="margin-top: 34px;">
            <div>
              <span class="ed-kicker">14 · TROUBLESHOOTING</span>
              <h2 class="p3-h2">故障排查知识库</h2>
            </div>
          </div>
          <div class="p3-grid-2">
            <a v-for="tr in troubleshootLinks" :key="tr.href" :href="tr.href" class="p3-mini-card">
              <h3>{{ tr.title }}</h3>
              <p>{{ tr.desc }}</p>
            </a>
          </div>
        </section>

        <!-- 19 & 20. FAQ问题库 + 最新文章和更新日志 -->
        <section class="p3-block p3-soft-band">
          <div class="p3-dual">
            <div>
              <span class="ed-kicker">15 · FAQ</span>
              <h2 class="p3-h2" style="margin: 8px 0 16px;">常见问题库</h2>
              <div class="p3-faq">
                <div v-for="(item, idx) in HOME_FAQS" :key="idx" class="p3-faq-row">
                  <button
                    type="button"
                    class="p3-faq-btn"
                    :aria-expanded="openFaq === idx"
                    @click="openFaq = openFaq === idx ? null : idx"
                  >
                    <span>{{ item.q }}</span>
                    <span class="p3-faq-icon">{{ openFaq === idx ? '−' : '+' }}</span>
                  </button>
                  <div v-if="openFaq === idx" class="p3-faq-ans">{{ item.a }}</div>
                </div>
              </div>
            </div>

            <div>
              <span class="ed-kicker">16 · UPDATES LOG</span>
              <h2 class="p3-h2" style="margin: 8px 0 16px;">最新文章与更新日志</h2>
              <div class="p3-logs">
                <a v-for="u in updateLogs" :key="u.title" :href="u.href" class="p3-log-item">
                  <div class="p3-log-top">
                    <span class="ed-tag ed-tag-brand">{{ u.cat }}</span>
                    <time class="ed-num">{{ u.date }}</time>
                  </div>
                  <strong>{{ u.title }}</strong>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- RIGHT STICKY INFO RAIL -->
      <PortalRightRail class="p3-right" />
    </div>
  </div>
</template>

<style scoped>
/* =====================================================================
   V3.0 Widescreen 3-Column Portal Grid (1520px Max)
   ===================================================================== */
.p3-page {
  background: var(--ed-bg-main);
  padding: 24px 0 56px;
}

.p3-shell {
  width: 100%;
  max-width: 1540px;
  margin: 0 auto;
  padding: 0 24px;
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr) 276px;
  gap: 24px;
  align-items: stretch;
}

@media (max-width: 1360px) {
  .p3-shell {
    grid-template-columns: 208px minmax(0, 1fr) 252px;
    gap: 18px;
    padding: 0 18px;
  }
}

@media (max-width: 1180px) {
  .p3-shell {
    grid-template-columns: minmax(0, 1fr) 268px;
    gap: 20px;
  }
  .p3-left {
    grid-column: 1 / -1;
  }
}

@media (max-width: 960px) {
  .p3-page {
    padding: 16px 0 36px;
  }
  .p3-shell {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 0 14px;
  }
}

.p3-main {
  min-width: 0;
  display: grid;
  gap: 24px;
}

/* =====================================================================
   Hero Cover inside Center Main
   ===================================================================== */
.p3-hero {
  background: linear-gradient(145deg, #ffffff 0%, #eff5ff 100%);
  border-radius: 26px;
  padding: 36px;
  box-shadow: var(--ed-shadow-md);
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 28px;
  align-items: center;
}

@media (max-width: 820px) {
  .p3-hero {
    grid-template-columns: 1fr;
    padding: 24px 18px;
    border-radius: 20px;
    gap: 20px;
  }
}

.p3-hero-title {
  margin: 14px 0 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: clamp(1.5rem, 2.3vw, 2.15rem);
  font-weight: 800;
  line-height: 1.24;
  letter-spacing: -0.028em;
  color: var(--ed-ink);
}

.p3-hero-year {
  font-size: clamp(2.8rem, 4.4vw, 3.8rem);
  line-height: 0.96;
  color: var(--ed-brand);
}

.p3-hero-lead {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--ed-muted);
  margin: 0 0 22px;
}

.p3-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}

.p3-hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  font-size: 12.5px;
  color: var(--ed-muted);
}

.p3-hero-meta strong {
  color: var(--ed-ink);
}

.p3-hero-podium {
  display: grid;
  gap: 10px;
}

.p3-pod-card {
  display: grid;
  grid-template-columns: 30px 42px 1fr 18px;
  align-items: center;
  gap: 12px;
  padding: 13px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.88);
  text-decoration: none;
  box-shadow: var(--ed-shadow-sm);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.p3-pod-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--ed-shadow-md);
}

.p3-pod-card.lead {
  background: linear-gradient(95deg, #ffffff 0%, #e4efff 100%);
  box-shadow: 0 12px 28px -14px rgba(49, 95, 232, 0.25);
}

.p3-pod-num {
  font-size: 20px;
  font-weight: 800;
  color: var(--ed-subtle);
}

.p3-pod-card.lead .p3-pod-num {
  color: var(--ed-brand);
}

.p3-pod-card img {
  width: 42px;
  height: 42px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 11px;
}

.p3-pod-info strong {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 800;
  color: var(--ed-ink);
}

.p3-pod-info em {
  font-style: normal;
  font-size: 10.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  background: var(--ed-ice);
  color: var(--ed-brand);
}

.p3-pod-info span {
  display: block;
  font-size: 12px;
  color: var(--ed-muted);
  margin-top: 2px;
}

.p3-pod-arrow {
  color: var(--ed-brand);
  font-weight: 700;
}

/* =====================================================================
   Section Block Surfaces
   ===================================================================== */
.p3-block {
  background: var(--ed-bg-pure);
  border-radius: 24px;
  padding: 28px 30px;
  box-shadow: var(--ed-shadow-sm);
  min-width: 0;
}

.p3-soft-band {
  background: var(--ed-bg-soft);
}

.p3-mono-band {
  background: linear-gradient(155deg, #ffffff 0%, #eaf2ff 100%);
  box-shadow: var(--ed-shadow-md);
}

@media (max-width: 640px) {
  .p3-block {
    padding: 20px 16px;
    border-radius: 18px;
  }
}

.p3-block-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px 20px;
  margin-bottom: 20px;
}

.p3-h2 {
  font-size: clamp(1.3rem, 2vw, 1.65rem);
  font-weight: 800;
  letter-spacing: -0.022em;
  color: var(--ed-ink);
  margin: 6px 0 0;
}

.p3-sub {
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ed-muted);
  margin: 6px 0 0;
}

/* Tabs */
.p3-tabs-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--ed-rule);
}

.p3-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.p3-tab {
  padding: 7px 14px;
  border-radius: 999px;
  border: none;
  background: var(--ed-bg-soft);
  color: var(--ed-ink-soft);
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
}

.p3-tab.active {
  background: var(--ed-brand);
  color: #ffffff;
}

/* Full 12-Brand Ranking Rows */
.p3-rank-list {
  display: grid;
  gap: 10px;
}

.p3-rank-row {
  display: grid;
  grid-template-columns: 40px minmax(0, 1.45fr) minmax(0, 0.95fr) auto;
  align-items: center;
  gap: 16px;
  padding: 15px 16px;
  border-radius: 16px;
  background: var(--ed-bg-main);
  transition: background 0.18s ease, box-shadow 0.18s ease;
}

.p3-rank-row:hover {
  background: #ffffff;
  box-shadow: var(--ed-shadow-sm);
}

.p3-rank-row.lead {
  background: linear-gradient(95deg, #edf4ff 0%, #f8fbff 60%);
  box-shadow: 0 12px 30px -18px rgba(49, 95, 232, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.p3-page.is-revealed .p3-hero,
.p3-page.is-revealed .p3-rank-row.lead {
  animation: p3PremiereSettle 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes p3PremiereSettle {
  from {
    opacity: 0.78;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .p3-page.is-revealed .p3-hero,
  .p3-page.is-revealed .p3-rank-row.lead {
    animation: none;
  }
}

@media (max-width: 820px) {
  .p3-rank-row {
    grid-template-columns: 32px minmax(0, 1fr);
    gap: 10px;
  }
  .p3-rank-price,
  .p3-rank-actions {
    grid-column: 2;
  }
}

.p3-rank-num {
  font-size: 22px;
  font-weight: 800;
  color: var(--ed-subtle);
}

.p3-rank-row.lead .p3-rank-num {
  color: var(--ed-brand);
}

.p3-rank-brand {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
}

.p3-rank-brand img {
  width: 46px;
  height: 46px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 12px;
  flex-shrink: 0;
}

.p3-rank-info {
  min-width: 0;
}

.p3-rank-title-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.p3-rank-title-line a {
  font-size: 15.5px;
  font-weight: 800;
  color: var(--ed-ink);
  text-decoration: none;
}

.p3-rank-title-line a:hover {
  color: var(--ed-brand);
}

.p3-rank-reason {
  font-size: 12.8px;
  line-height: 1.5;
  color: var(--ed-ink-soft);
  margin: 4px 0 3px;
}

.p3-rank-meta-line {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  font-size: 11.5px;
  color: var(--ed-muted);
}

.p3-rank-price {
  display: grid;
  gap: 2px;
  font-size: 12.5px;
  color: var(--ed-muted);
}

.p3-cell-lbl {
  font-size: 11px;
  color: var(--ed-subtle);
}

.p3-rank-price strong {
  font-size: 13px;
  color: var(--ed-ink);
}

.p3-rank-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

/* Tiers */
.p3-tier-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

@media (max-width: 720px) {
  .p3-tier-3 {
    grid-template-columns: 1fr;
  }
}

.p3-tier-col {
  background: var(--ed-bg-pure);
  border-radius: 16px;
  padding: 16px;
  display: grid;
  gap: 8px;
}

.p3-tier-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--ed-rule);
}

.p3-tier-head span {
  font-size: 11.5px;
  color: var(--ed-muted);
}

.p3-tier-item {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 8px;
  border-radius: 10px;
  background: var(--ed-bg-main);
  text-decoration: none;
  font-size: 13.5px;
  font-weight: 650;
  color: var(--ed-ink);
}

.p3-tier-item img {
  width: 28px;
  height: 28px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 7px;
}

.p3-tier-item em {
  margin-left: auto;
  font-style: normal;
  font-size: 11.5px;
  color: var(--ed-brand);
}

/* Dual grids */
.p3-dual {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 720px) {
  .p3-dual {
    grid-template-columns: 1fr;
  }
}

.p3-feature-box {
  background: var(--ed-bg-main);
  border-radius: 18px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.p3-feature-box.is-ice {
  background: var(--ed-ice-soft);
}

.p3-feature-box h3 {
  font-size: 19px;
  font-weight: 800;
  color: var(--ed-ink);
  margin: 0;
}

.p3-feature-box p {
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--ed-ink-soft);
  margin: 0;
  flex: 1;
}

.p3-link-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

/* Monograph */
.p3-mono-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.p3-mono-brand {
  display: flex;
  align-items: center;
  gap: 14px;
}

.p3-mono-brand img {
  width: 54px;
  height: 54px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 14px;
}

.p3-mono-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.p3-plan-box {
  background: var(--ed-bg-pure);
  border-radius: 18px;
  padding: 20px;
  box-shadow: var(--ed-shadow-sm);
}

.p3-plan-box.is-ice {
  background: linear-gradient(155deg, #ffffff 0%, #e6f0ff 100%);
}

.p3-plan-box h3 {
  font-size: 17px;
  font-weight: 800;
  color: var(--ed-ink);
  margin: 10px 0 6px;
}

.p3-plan-price {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 8px;
}

.p3-plan-price strong {
  font-size: 32px;
  font-weight: 800;
  color: var(--ed-ink);
}

.p3-plan-box.is-ice .p3-plan-price strong {
  color: var(--ed-brand);
}

.p3-plan-price span {
  font-size: 13px;
  color: var(--ed-muted);
}

.p3-plan-box p {
  font-size: 13px;
  line-height: 1.62;
  color: var(--ed-ink-soft);
  margin: 0;
}

/* 4-col & 2-col Grids */
.p3-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 860px) {
  .p3-grid-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 440px) {
  .p3-grid-4 {
    grid-template-columns: 1fr;
  }
}

.p3-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 640px) {
  .p3-grid-2 {
    grid-template-columns: 1fr;
  }
}

.p3-mini-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  border-radius: 16px;
  background: var(--ed-bg-main);
  text-decoration: none;
  transition: transform 0.16s ease, box-shadow 0.16s ease;
}

.p3-mini-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--ed-shadow-sm);
}

.p3-mini-card h3 {
  font-size: 15px;
  font-weight: 750;
  color: var(--ed-ink);
  margin: 0;
}

.p3-mini-card p {
  font-size: 12.8px;
  line-height: 1.55;
  color: var(--ed-muted);
  margin: 0;
}

.p3-step-num {
  font-size: 22px;
  font-weight: 800;
  color: var(--ed-brand);
}

.p3-go {
  font-size: 12.5px;
  font-weight: 650;
  color: var(--ed-brand);
  margin-top: auto;
}

/* Directory */
.p3-dir-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 18px;
}

@media (max-width: 780px) {
  .p3-dir-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 440px) {
  .p3-dir-grid {
    grid-template-columns: 1fr;
  }
}

.p3-dir-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 6px;
  border-bottom: 1px solid var(--ed-rule);
  text-decoration: none;
}

.p3-dir-item img {
  width: 38px;
  height: 38px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
}

.p3-dir-body {
  flex: 1;
  min-width: 0;
}

.p3-dir-body strong {
  display: block;
  font-size: 14px;
  color: var(--ed-ink);
}

.p3-dir-body span {
  display: block;
  font-size: 11.5px;
  color: var(--ed-muted);
}

.p3-dir-item em {
  font-style: normal;
  font-size: 12px;
  font-weight: 700;
  color: var(--ed-brand);
}

/* Table */
.p3-table-wrap {
  overflow-x: auto;
  border-radius: 14px;
  background: var(--ed-bg-pure);
}

.p3-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.p3-table th {
  text-align: left;
  padding: 11px 14px;
  background: var(--ed-ice-soft);
  color: var(--ed-ink);
  font-weight: 700;
  white-space: nowrap;
}

.p3-table td {
  padding: 11px 14px;
  border-top: 1px solid var(--ed-rule);
  color: var(--ed-ink-soft);
}

.p3-table a {
  color: var(--ed-brand);
  font-weight: 650;
  text-decoration: none;
}

.p3-cycle-card {
  display: grid;
  gap: 4px;
  padding: 16px 18px;
  border-radius: 14px;
  background: var(--ed-bg-pure);
  text-decoration: none;
}

.p3-cycle-card strong {
  font-size: 14.5px;
  color: var(--ed-ink);
}

.p3-cycle-card span {
  font-size: 12.5px;
  color: var(--ed-brand);
}

/* Guide & Tech lists */
.p3-num-list,
.p3-tech-list {
  display: grid;
  gap: 10px;
}

.p3-num-row,
.p3-tech-row {
  display: grid;
  grid-template-columns: 36px 1fr;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--ed-rule);
  text-decoration: none;
}

.p3-tech-row {
  grid-template-columns: 48px 1fr;
  align-items: start;
}

.p3-num-row > span {
  font-size: 18px;
  font-weight: 800;
  color: var(--ed-brand);
}

.p3-num-row strong,
.p3-tech-row strong {
  display: block;
  font-size: 14.5px;
  color: var(--ed-ink);
  margin-bottom: 3px;
}

.p3-num-row p,
.p3-tech-row p {
  font-size: 12.8px;
  line-height: 1.5;
  color: var(--ed-muted);
  margin: 0;
}

/* Tool tiles */
.p3-tool-tile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border-radius: 14px;
  background: var(--ed-bg-pure);
  text-decoration: none;
  transition: transform 0.16s ease, box-shadow 0.16s ease;
}

.p3-tool-tile:hover {
  transform: translateY(-2px);
  box-shadow: var(--ed-shadow-sm);
}

.p3-tool-tile img {
  border-radius: 8px;
  object-fit: contain;
  flex-shrink: 0;
}

.p3-tool-fb {
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: var(--ed-ice);
  color: var(--ed-brand);
  font-size: 12px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.p3-tool-tile strong {
  display: block;
  font-size: 13.5px;
  color: var(--ed-ink);
}

.p3-tool-tile span {
  display: block;
  font-size: 11.5px;
  color: var(--ed-muted);
}

/* FAQ & Logs */
.p3-faq {
  background: var(--ed-bg-pure);
  border-radius: 16px;
  padding: 4px 16px;
}

.p3-faq-row {
  border-bottom: 1px solid var(--ed-rule);
}

.p3-faq-row:last-child {
  border-bottom: none;
}

.p3-faq-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 2px;
  border: none;
  background: transparent;
  color: var(--ed-ink);
  font-size: 14px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}

.p3-faq-icon {
  color: var(--ed-brand);
  font-size: 18px;
}

.p3-faq-ans {
  padding: 0 12px 14px 2px;
  font-size: 13.2px;
  line-height: 1.65;
  color: var(--ed-muted);
}

.p3-logs {
  display: grid;
  gap: 10px;
}

.p3-log-item {
  display: grid;
  gap: 6px;
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--ed-bg-pure);
  text-decoration: none;
}

.p3-log-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.p3-log-top time {
  font-size: 11.5px;
  color: var(--ed-muted);
}

.p3-log-item strong {
  font-size: 13.5px;
  line-height: 1.48;
  color: var(--ed-ink);
}
</style>
