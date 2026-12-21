<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'

interface SearchResult {
  url: string
  meta?: { title?: string }
  excerpt?: string
}

const open = ref(false)
const query = ref('')
const results = ref<SearchResult[]>([])
const loading = ref(false)
const unavailable = ref(false)
const inputEl = ref<HTMLInputElement | null>(null)
let pagefindApi: any = null

async function ensurePagefind() {
  if (pagefindApi || unavailable.value) return
  try {
    const loader = new Function('return import("/pagefind/pagefind.js")')
    pagefindApi = await loader()
    await pagefindApi.init?.()
  } catch {
    unavailable.value = true
  }
}

async function runSearch(q: string) {
  const trimmed = q.trim()
  if (!trimmed) {
    results.value = []
    return
  }
  await ensurePagefind()
  if (!pagefindApi) return
  loading.value = true
  try {
    const res = await pagefindApi.search(trimmed)
    const items = await Promise.all(res.results.slice(0, 10).map((r: any) => r.data()))
    results.value = items
  } catch {
    results.value = []
  } finally {
    loading.value = false
  }
}

function openModal() {
  open.value = true
  nextTick(() => {
    inputEl.value?.focus()
    ensurePagefind()
  })
}

function closeModal() {
  open.value = false
}

function onKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open.value ? closeModal() : openModal()
  } else if (e.key === 'Escape' && open.value) {
    closeModal()
  }
}

watch(query, (val) => {
  runSearch(val)
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <button
    type="button"
    class="obs-search-trigger"
    aria-label="全站搜索"
    @click="openModal"
  >
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" stroke-linecap="round" />
    </svg>
    <span class="obs-search-label">搜索档案与文章</span>
    <kbd class="obs-search-kbd">Ctrl K</kbd>
  </button>

  <Teleport to="body">
    <div v-if="open" class="obs-search-backdrop" @click.self="closeModal">
      <div class="obs-search-panel" role="dialog" aria-modal="true" aria-label="站内全文搜索">
        <div class="obs-search-head">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.8-3.8" stroke-linecap="round" />
          </svg>
          <input
            ref="inputEl"
            v-model="query"
            type="search"
            placeholder="搜索：2027机场推荐、边缘节点、Clash、每GB成本..."
          />
          <button type="button" class="obs-search-close" @click="closeModal">ESC</button>
        </div>

        <div class="obs-search-body">
          <p v-if="unavailable" class="obs-search-hint">
            当前为开发预览模式，Pagefind 全文索引在执行 <code>npm run build</code> 构建后自动可用。
          </p>
          <p v-else-if="loading" class="obs-search-hint">正在检索索引...</p>
          <p v-else-if="query.trim() && results.length === 0" class="obs-search-hint">
            未找到匹配内容，建议尝试更短的关键词（如“边缘节点”“年付”“Clash”）。
          </p>
          <div v-else-if="results.length > 0" class="obs-search-list">
            <a
              v-for="(item, idx) in results"
              :key="idx"
              :href="item.url"
              class="obs-search-item"
              @click="closeModal"
            >
              <div class="obs-search-title">{{ item.meta?.title || item.url }}</div>
              <div v-if="item.excerpt" class="obs-search-excerpt" v-html="item.excerpt" />
            </a>
          </div>
          <div v-else class="obs-search-quick">
            <span>热门检索：</span>
            <button type="button" @click="query = '边缘节点'">边缘节点</button>
            <button type="button" @click="query = '2027机场推荐'">2027机场推荐</button>
            <button type="button" @click="query = '年付'">年付套餐</button>
            <button type="button" @click="query = 'Clash Verge'">Clash Verge</button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.obs-search-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  margin-left: 12px;
  border-radius: 10px;
  background: var(--obs-surface);
  border: 1px solid var(--obs-border-subtle);
  color: var(--obs-text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.obs-search-trigger:hover {
  border-color: var(--obs-cobalt-500);
  color: var(--obs-cobalt-500);
}

.obs-search-kbd {
  font-size: 11px;
  padding: 2px 6px;
  border-radius: 6px;
  background: var(--obs-surface-soft);
  color: var(--obs-text-muted);
}

@media (max-width: 960px) {
  .obs-search-label,
  .obs-search-kbd {
    display: none;
  }
  .obs-search-trigger {
    padding: 0 10px;
    margin-left: 6px;
  }
}

.obs-search-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(241, 245, 249, 0.72);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 80px 16px 24px;
}

.obs-search-panel {
  width: 100%;
  max-width: 680px;
  background: var(--obs-surface);
  border-radius: 22px;
  border: 1px solid var(--obs-border-hairline);
  box-shadow: var(--obs-shadow-card);
  overflow: hidden;
}

.obs-search-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--obs-border-subtle);
  color: var(--obs-text-muted);
}

.obs-search-head input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: var(--obs-text-primary);
  font-size: 15px;
}

.obs-search-close {
  font-size: 11px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid var(--obs-border-subtle);
  background: var(--obs-surface-soft);
  color: var(--obs-text-muted);
  cursor: pointer;
}

.obs-search-body {
  max-height: 60vh;
  overflow-y: auto;
  padding: 14px 18px 18px;
}

.obs-search-hint {
  margin: 12px 0;
  font-size: 14px;
  color: var(--obs-text-secondary);
}

.obs-search-list {
  display: grid;
  gap: 10px;
}

.obs-search-item {
  display: block;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--obs-surface-soft);
  text-decoration: none;
  transition: background 0.15s ease;
}

.obs-search-item:hover {
  background: var(--obs-cobalt-50);
}

.obs-search-title {
  font-weight: 700;
  font-size: 14.5px;
  color: var(--obs-text-primary);
  margin-bottom: 4px;
}

.obs-search-excerpt {
  font-size: 13px;
  line-height: 1.55;
  color: var(--obs-text-secondary);
}

.obs-search-excerpt :deep(mark) {
  background: rgba(29, 94, 240, 0.18);
  color: var(--obs-cobalt-600);
  border-radius: 4px;
  padding: 0 3px;
}

.obs-search-quick {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: var(--obs-text-muted);
}

.obs-search-quick button {
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid var(--obs-border-subtle);
  background: var(--obs-surface-soft);
  color: var(--obs-text-secondary);
  cursor: pointer;
  font-size: 12.5px;
}

.obs-search-quick button:hover {
  border-color: var(--obs-cobalt-500);
  color: var(--obs-cobalt-500);
}
</style>
