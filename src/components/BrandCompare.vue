<script setup lang="ts">
import { ref, computed } from 'vue'
import { BRANDS } from '../../data/brands'

const selectedIds = ref<string[]>(['edgenova', 'jilianyun', 'guangnianti'])

const selectedBrands = computed(() =>
  BRANDS.filter((b) => selectedIds.value.includes(b.id))
)

function toggle(id: string) {
  if (selectedIds.value.includes(id)) {
    if (selectedIds.value.length > 2) {
      selectedIds.value = selectedIds.value.filter((i) => i !== id)
    }
  } else if (selectedIds.value.length < 4) {
    selectedIds.value = [...selectedIds.value, id]
  }
}
</script>

<template>
  <div class="cmp-box">
    <p class="cmp-tip">选择 2–4 家品牌进行同屏对比（已选 {{ selectedIds.length }}/4）：</p>
    <div class="cmp-chips">
      <button
        v-for="b in BRANDS"
        :key="b.id"
        type="button"
        class="cmp-chip"
        :class="{ active: selectedIds.includes(b.id) }"
        @click="toggle(b.id)"
      >
        {{ b.name }}
      </button>
    </div>

    <div class="cmp-table-scroll">
      <table class="cmp-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="b in selectedBrands" :key="b.id">
              <div class="cmp-th">
                <img :src="b.logo" :alt="b.name" width="28" height="28" />
                <span>{{ b.name }}</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>档案分级 / 完整度</td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.tier }} 级 · {{ b.dataCompleteness }}%</td>
          </tr>
          <tr>
            <td>商业关系</td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.isCommercialLead ? '本站唯一重点商业主推' : '常规收录（含推广参数）' }}</td>
          </tr>
          <tr>
            <td>代表套餐 / 价格</td>
            <td v-for="b in selectedBrands" :key="b.id">
              <span v-if="b.id === 'edgenova'">限时体验月付 15元/月；年付优惠套餐 45GB/月（用券折算约5.9元/月）</span>
              <span v-else>待核验（请以官网实时结账页为准）</span>
            </td>
          </tr>
          <tr>
            <td>线路核验状态</td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.routeStatus }}</td>
          </tr>
          <tr>
            <td>支持客户端示例</td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.clients.slice(0, 4).join(' / ') }}</td>
          </tr>
          <tr>
            <td>最后核验日期</td>
            <td v-for="b in selectedBrands" :key="b.id" class="obs-tabular">{{ b.lastVerified }}</td>
          </tr>
          <tr>
            <td>官方注册入口</td>
            <td v-for="b in selectedBrands" :key="b.id">
              <a :href="b.officialRegisterUrl" target="_blank" rel="sponsored noopener noreferrer">打开官方入口 ↗</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.cmp-tip {
  font-size: 13.5px;
  color: var(--obs-text-secondary);
  margin: 0 0 10px;
}

.cmp-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.cmp-chip {
  padding: 6px 13px;
  border-radius: 999px;
  border: 1px solid var(--obs-border-subtle);
  background: var(--obs-surface);
  color: var(--obs-text-secondary);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.cmp-chip.active {
  background: var(--obs-cobalt-500);
  color: #fff;
  border-color: var(--obs-cobalt-500);
}

.cmp-table-scroll {
  overflow-x: auto;
}

.cmp-th {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.cmp-th img {
  border-radius: 6px;
}
</style>
