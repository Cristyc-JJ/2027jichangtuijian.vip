<script setup lang="ts">
import { ref, computed } from 'vue'

const cycleMonths = ref(12)
const totalPrice = ref(70.8)
const monthlyGb = ref(45)

const monthlyCost = computed(() => {
  if (!cycleMonths.value || cycleMonths.value <= 0) return '0.00'
  return (totalPrice.value / cycleMonths.value).toFixed(2)
})

const perGbCost = computed(() => {
  const totalGb = monthlyGb.value * cycleMonths.value
  if (!totalGb || totalGb <= 0) return '0.000'
  return (totalPrice.value / totalGb).toFixed(3)
})

function loadPreset(months: number, price: number, gb: number) {
  cycleMonths.value = months
  totalPrice.value = price
  monthlyGb.value = gb
}
</script>

<template>
  <div class="calc-card">
    <div class="calc-presets">
      <span>快速算例：</span>
      <button type="button" @click="loadPreset(12, 70.8, 45)">边缘节点年付优惠档参考（45GB/月 ≈5.9元/月）</button>
      <button type="button" @click="loadPreset(1, 15, 50)">月付体验档算例（假设15元/50GB）</button>
      <button type="button" @click="loadPreset(3, 60, 120)">季付常规算例（60元/季）</button>
    </div>

    <div class="calc-grid">
      <div class="calc-inputs">
        <label>
          <span>实付周期（月）</span>
          <input v-model.number="cycleMonths" type="number" min="1" max="36" step="1" />
        </label>
        <label>
          <span>当期实付总价（元）</span>
          <input v-model.number="totalPrice" type="number" min="0" step="0.1" />
        </label>
        <label>
          <span>每月可用流量（GB）</span>
          <input v-model.number="monthlyGb" type="number" min="1" step="1" />
        </label>
      </div>

      <div class="calc-results">
        <div class="calc-res-box">
          <div class="calc-res-lbl">折算月均成本</div>
          <div class="calc-res-val obs-tabular">¥{{ monthlyCost }}<span>/月</span></div>
        </div>
        <div class="calc-res-box is-accent">
          <div class="calc-res-lbl">每 GB 实际单价</div>
          <div class="calc-res-val obs-tabular">¥{{ perGbCost }}<span>/GB</span></div>
        </div>
        <p class="calc-note">
          注：本工具仅用于帮读者换算真实周期成本，算例中的预设值若非官方已核实数值则仅作公式演示；高倍率节点（如 2x）的实际成本会成倍增加。
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.calc-card {
  background: var(--ed-bg-pure);
  border-radius: var(--ed-r-xl);
  padding: 32px;
  box-shadow: var(--ed-shadow-sm);
  min-width: 0;
}

@media (max-width: 560px) {
  .calc-card {
    padding: 20px 16px;
    border-radius: var(--ed-r-md);
  }
}

.calc-presets {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  font-size: 13px;
  color: var(--obs-text-muted);
}

.calc-presets button {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--obs-border-subtle);
  background: var(--obs-surface-soft);
  color: var(--obs-text-secondary);
  font-size: 12.5px;
  cursor: pointer;
}

.calc-presets button:hover {
  border-color: var(--obs-cobalt-500);
  color: var(--obs-cobalt-500);
}

.calc-grid {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 24px;
  align-items: center;
}

@media (max-width: 780px) {
  .calc-grid {
    grid-template-columns: 1fr;
  }
}

.calc-inputs {
  display: grid;
  gap: 14px;
}

.calc-inputs label {
  display: grid;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--obs-text-primary);
}

.calc-inputs input {
  width: 100%;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1px solid var(--obs-border-strong);
  background: var(--obs-glacier-bg);
  color: var(--obs-text-primary);
  font-size: 15px;
  font-variant-numeric: tabular-nums;
}

.calc-results {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  min-width: 0;
}

@media (max-width: 480px) {
  .calc-results {
    grid-template-columns: 1fr;
  }
}

.calc-res-box {
  padding: 20px;
  border-radius: 16px;
  background: var(--obs-surface-soft);
}

.calc-res-box.is-accent {
  background: linear-gradient(145deg, #eef4ff 0%, #ddeaff 100%);
  color: var(--ed-brand);
}

.calc-res-lbl {
  font-size: 12.5px;
  opacity: 0.82;
  margin-bottom: 6px;
}

.calc-res-val {
  font-size: 28px;
  font-weight: 850;
  line-height: 1.1;
}

.calc-res-val span {
  font-size: 13px;
  font-weight: 600;
  margin-left: 3px;
}

.calc-note {
  grid-column: 1 / -1;
  margin: 4px 0 0;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--obs-text-muted);
}
</style>
