<script setup lang="ts">
import { SITE_CONFIG, FOOTER_GROUPS } from '../../data/site'
</script>

<template>
  <footer class="ed-footer">
    <div class="ed-container">
      <div class="ed-footer-top">
        <div class="ed-footer-brand">
          <div class="ed-footer-mark">
            <img src="/brand-mark.svg" alt="2027机场推荐标志" width="34" height="34" />
            <div>
              <div class="ed-footer-title">{{ SITE_CONFIG.brandName }}</div>
              <div class="ed-footer-en">{{ SITE_CONFIG.brandEn }}</div>
            </div>
          </div>
          <p class="ed-footer-desc">
            独立中文机场年度评测研究杂志。聚焦 2027 排行榜、12 家品牌档案核验、套餐价格数据库与客户端/AI 工具官方资源。
          </p>
          <p class="ed-footer-updated">
            最近资料核验：<strong class="ed-num">{{ SITE_CONFIG.lastVerified }}</strong> · {{ SITE_CONFIG.edition }}
          </p>
        </div>

        <nav
          v-for="group in FOOTER_GROUPS"
          :key="group.title"
          class="ed-footer-col"
          :aria-label="group.title"
        >
          <h4>{{ group.title }}</h4>
          <ul>
            <li v-for="link in group.links" :key="link.href">
              <a :href="link.href">{{ link.label }}</a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="ed-footer-bottom">
        <p>
          商业披露：边缘节点（EdgeNova）为本站唯一重点商业主推合作方，站内含推广参数的注册链接均已标注
          <code>rel="sponsored"</code>。未核验的套餐、测速、在线率与优惠码统一标为“待核验”，绝不编造数据。
        </p>
        <p class="ed-footer-copy">© 2026–2027 {{ SITE_CONFIG.brandName }} · {{ SITE_CONFIG.domain }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ed-footer {
  background: var(--ed-bg-soft);
  padding: 72px 0 44px;
  border-top: 1px solid var(--ed-rule);
}

@media (max-width: 640px) {
  .ed-footer {
    padding: 52px 0 36px;
  }
}

.ed-footer-top {
  display: grid;
  grid-template-columns: 1.6fr repeat(3, 1fr);
  gap: 44px;
}

@media (max-width: 920px) {
  .ed-footer-top {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }
}

@media (max-width: 540px) {
  .ed-footer-top {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}

.ed-footer-mark {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.ed-footer-title {
  font-size: 16.5px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--ed-ink);
}

.ed-footer-en {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--ed-brand);
}

.ed-footer-desc {
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--ed-muted);
  max-width: 360px;
  margin: 0 0 14px;
}

.ed-footer-updated {
  font-size: 12.5px;
  color: var(--ed-ink-soft);
  margin: 0;
}

.ed-footer-col h4 {
  font-size: 13px;
  font-weight: 750;
  letter-spacing: 0.04em;
  color: var(--ed-ink);
  margin: 0 0 14px;
}

.ed-footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 10px;
}

.ed-footer-col a {
  font-size: 13.5px;
  color: var(--ed-muted);
  text-decoration: none;
  transition: color 0.18s ease;
}

.ed-footer-col a:hover {
  color: var(--ed-brand);
}

.ed-footer-bottom {
  margin-top: 48px;
  padding-top: 22px;
  border-top: 1px solid var(--ed-rule);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 28px;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--ed-muted);
}

.ed-footer-bottom p {
  margin: 0;
}

.ed-footer-bottom code {
  color: var(--ed-brand);
  background: var(--ed-ice-soft);
  padding: 1px 6px;
  border-radius: 5px;
}

.ed-footer-copy {
  color: var(--ed-ink-soft);
  font-weight: 600;
}
</style>
