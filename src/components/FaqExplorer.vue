<script setup lang="ts">
import { ref, computed } from 'vue'
import { FULL_FAQS, FAQ_CATEGORIES, type FaqCategory } from '../../data/faq-full'

const props = defineProps<{
  initialCategory?: FaqCategory | 'all'
}>()

const activeCat = ref<FaqCategory | 'all'>(props.initialCategory || 'all')
const keyword = ref('')
const openIds = ref<Set<number>>(new Set([1, 2]))

const filtered = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return FULL_FAQS.filter((item) => {
    if (activeCat.value !== 'all' && item.category !== activeCat.value) return false
    if (!q) return true
    return item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
  })
})

function toggle(id: number) {
  const next = new Set(openIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  openIds.value = next
}

function expandAll() {
  openIds.value = new Set(filtered.value.slice(0, 30).map((i) => i.id))
}

function collapseAll() {
  openIds.value = new Set()
}
</script>

<template>
  <div class="fqx-wrap">
    <div class="fqx-toolbar">
      <div class="fqx-search">
        <input
          v-model="keyword"
          type="search"
          placeholder="搜索问题关键词（如：2027机场推荐、边缘节点、年付、Clash、Cursor、倍率...）"
        />
      </div>
      <div class="fqx-meta">
        <span>共收录 <strong class="ed-num">{{ FULL_FAQS.length }}</strong> 个问答 · 当前匹配 <strong class="ed-num">{{ filtered.length }}</strong> 条</span>
        <div class="fqx-ctrl">
          <button type="button" @click="expandAll">展开前30条</button>
          <button type="button" @click="collapseAll">全部收起</button>
        </div>
      </div>
    </div>

    <div class="fqx-cats" role="tablist" aria-label="FAQ分类">
      <button
        type="button"
        class="fqx-cat"
        :class="{ active: activeCat === 'all' }"
        @click="activeCat = 'all'"
      >
        全部 ({{ FULL_FAQS.length }})
      </button>
      <button
        v-for="cat in FAQ_CATEGORIES"
        :key="cat.name"
        type="button"
        class="fqx-cat"
        :class="{ active: activeCat === cat.name }"
        @click="activeCat = cat.name"
      >
        {{ cat.name }} ({{ FULL_FAQS.filter((f) => f.category === cat.name).length }})
      </button>
    </div>

    <div v-if="filtered.length === 0" class="fqx-empty">
      未匹配到相关问答，请尝试更短关键词或切换为“全部”。
    </div>

    <div v-else class="fqx-list">
      <div v-for="item in filtered" :key="item.id" class="fqx-row">
        <button
          type="button"
          class="fqx-q"
          :aria-expanded="openIds.has(item.id)"
          @click="toggle(item.id)"
        >
          <span class="fqx-num ed-num">{{ String(item.id).padStart(3, '0') }}</span>
          <span class="fqx-q-text">{{ item.q }}</span>
          <span class="fqx-badge">{{ item.category }}</span>
          <span class="fqx-sign">{{ openIds.has(item.id) ? '−' : '+' }}</span>
        </button>
        <div v-if="openIds.has(item.id)" class="fqx-a">{{ item.a }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fqx-wrap {
  margin: 20px 0;
}

.fqx-toolbar {
  display: grid;
  gap: 12px;
  margin-bottom: 16px;
}

.fqx-search input {
  width: 100%;
  padding: 13px 16px;
  border-radius: 14px;
  border: 1px solid var(--ed-rule-strong);
  background: var(--ed-bg-main);
  color: var(--ed-ink);
  font-size: 14.5px;
  outline: none;
}

.fqx-search input:focus {
  border-color: var(--ed-brand);
  background: #ffffff;
}

.fqx-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  font-size: 13px;
  color: var(--ed-muted);
}

.fqx-meta strong {
  color: var(--ed-brand);
}

.fqx-ctrl {
  display: flex;
  gap: 8px;
}

.fqx-ctrl button {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--ed-rule-strong);
  background: #ffffff;
  color: var(--ed-ink-soft);
  font-size: 12px;
  cursor: pointer;
}

.fqx-ctrl button:hover {
  border-color: var(--ed-brand);
  color: var(--ed-brand);
}

.fqx-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.fqx-cat {
  padding: 7px 14px;
  border-radius: 999px;
  border: none;
  background: var(--ed-bg-soft);
  color: var(--ed-ink-soft);
  font-size: 12.5px;
  font-weight: 650;
  cursor: pointer;
}

.fqx-cat.active {
  background: var(--ed-brand);
  color: #ffffff;
}

.fqx-empty {
  padding: 28px;
  text-align: center;
  border-radius: 14px;
  background: var(--ed-bg-main);
  color: var(--ed-muted);
  font-size: 14px;
}

.fqx-list {
  border-top: 1px solid var(--ed-rule-strong);
}

.fqx-row {
  border-bottom: 1px solid var(--ed-rule);
}

.fqx-q {
  width: 100%;
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr) auto 20px;
  align-items: center;
  gap: 10px;
  padding: 15px 4px;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
  color: var(--ed-ink);
}

.fqx-q:hover .fqx-q-text {
  color: var(--ed-brand);
}

.fqx-num {
  font-size: 12px;
  font-weight: 700;
  color: var(--ed-brand);
}

.fqx-q-text {
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1.48;
}

.fqx-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ed-bg-soft);
  color: var(--ed-muted);
  white-space: nowrap;
}

@media (max-width: 600px) {
  .fqx-q {
    grid-template-columns: 32px minmax(0, 1fr) 18px;
  }
  .fqx-badge {
    display: none;
  }
}

.fqx-sign {
  font-size: 18px;
  color: var(--ed-brand);
  text-align: center;
}

.fqx-a {
  padding: 0 28px 16px 48px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--ed-ink-soft);
}

@media (max-width: 600px) {
  .fqx-a {
    padding: 0 12px 14px 36px;
  }
}
</style>
