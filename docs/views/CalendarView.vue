<script setup lang="ts">
import { ref, computed } from 'vue'
import { AkCalendar } from '@akoma'

// ── Demo A: bare calendar (no values) ────────────────────────
const now = new Date()
const yearA = ref(now.getFullYear())
const monthA = ref(now.getMonth())
const selectedA = ref('')

// ── Demo B: heat-map with cell-sub slot (StudyFlow pattern) ──
const yearB = ref(now.getFullYear())
const monthB = ref(now.getMonth())
const selectedB = ref(toDateStr(now))

const studyData = computed<Map<string, number>>(() => {
  const m = new Map<string, number>()
  const today = now
  for (let i = 0; i < 28; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i)
    const key = toDateStr(d)
    const rand = Math.random()
    if (rand > 0.3) m.set(key, Math.floor(rand * 18000)) // 0–5h in seconds
  }
  return m
})

function shortTime(s: number): string {
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}`
  return `${m}m`
}

const monthTotalB = computed(() => {
  let total = 0
  for (const [date, secs] of studyData.value) {
    const d = new Date(date + 'T12:00:00')
    if (d.getFullYear() === yearB.value && d.getMonth() === monthB.value) total += secs
  }
  return total
})

const monthLabelB = computed(() => {
  const d = new Date(yearB.value, monthB.value, 1)
  return d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')
})

function formatShortTotal(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (h > 0) return `${h}H ${String(m).padStart(2, '0')}M`
  return `${m}M`
}

// ── Demo C: Habitify pattern (no cell-sub, binary) ──────────
const yearC = ref(now.getFullYear())
const monthC = ref(now.getMonth())
const selectedC = ref('')

const habitData = computed<Map<string, number>>(() => {
  const m = new Map<string, number>()
  const today = now
  for (let i = 0; i < 26; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i)
    if (Math.random() > 0.25) m.set(toDateStr(d), 1)
  }
  return m
})

function toDateStr(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
</script>

<template>
  <header class="docs-page-header reveal">
    <span class="page-label">Components</span>
    <h1 class="page-title">Calendar</h1>
    <p class="docs-lead">
      Month-grid calendar with heat-map intensity coloring. Intensity is normalized
      against <code>maxValue</code> and mapped to the product's accent palette via
      <code>completionShade()</code>. Composable via <code>#cell-sub</code> and
      <code>#legend</code> slots.
    </p>
  </header>

  <!-- Demo A: bare -->
  <section class="docs-section reveal reveal-d1">
    <h2 class="docs-section__title">Basic — date picker</h2>
    <div class="docs-preview">
      <div class="cal-demo-frame">
        <AkCalendar
          :year="yearA"
          :month="monthA"
          :selected-date="selectedA"
          @select="selectedA = $event"
          @update:month="(y, m) => { yearA = y; monthA = m }"
        />
      </div>
    </div>
    <pre class="docs-code">&lt;AkCalendar
  :year="year"
  :month="month"
  :selected-date="selected"
  @select="selected = $event"
  @update:month="(y, m) =&gt; { year = y; month = m }"
/&gt;</pre>
  </section>

  <!-- Demo B: heat-map + cell-sub (StudyFlow) -->
  <section class="docs-section reveal reveal-d2">
    <h2 class="docs-section__title">Heat-map with sub-label</h2>
    <p class="docs-section__desc">
      Pass <code>dailyValues</code> (a <code>Map&lt;string, number&gt;</code>) and
      use <code>#cell-sub</code> to render a value label inside each cell.
    </p>
    <div class="docs-preview">
      <div class="cal-demo-frame">
        <AkCalendar
          :year="yearB"
          :month="monthB"
          :selected-date="selectedB"
          :daily-values="studyData"
          :max-value="18000"
          :future-dates-disabled="false"
          @select="selectedB = $event"
          @update:month="(y, m) => { yearB = y; monthB = m }"
        >
          <template #cell-sub="{ value }">
            <template v-if="value > 0">{{ shortTime(value) }}</template>
          </template>
          <template #legend>
            <div class="demo-legend">
              <div class="demo-legend__swatches">
                <div class="demo-swatch ak-completion-shade--none" />
                <div class="demo-swatch ak-completion-shade--lighter" />
                <div class="demo-swatch ak-completion-shade--light" />
                <div class="demo-swatch ak-completion-shade--base" />
                <div class="demo-swatch ak-completion-shade--dark" />
                <span class="demo-legend__label">0+ → 5h+</span>
              </div>
              <span class="demo-legend__total">{{ monthLabelB }}: {{ formatShortTotal(monthTotalB) }}</span>
            </div>
          </template>
        </AkCalendar>
      </div>
    </div>
    <pre v-pre class="docs-code">&lt;AkCalendar
  :daily-values="studyMap"
  :max-value="18000"
  ...
&gt;
  &lt;template #cell-sub="{ value }"&gt;
    &lt;template v-if="value &gt; 0"&gt;{{ shortTime(value) }}&lt;/template&gt;
  &lt;/template&gt;
  &lt;template #legend&gt;...&lt;/template&gt;
&lt;/AkCalendar&gt;</pre>
  </section>

  <!-- Demo C: Habitify binary pattern -->
  <section class="docs-section reveal reveal-d3">
    <h2 class="docs-section__title">Binary heat-map</h2>
    <p class="docs-section__desc">
      Pass binary values (0 or 1) with <code>maxValue="1"</code> for a done/not-done
      pattern — no sub-label needed.
    </p>
    <div class="docs-preview">
      <div class="cal-demo-frame">
        <AkCalendar
          :year="yearC"
          :month="monthC"
          :selected-date="selectedC"
          :daily-values="habitData"
          :max-value="1"
          @select="selectedC = $event"
          @update:month="(y, m) => { yearC = y; monthC = m }"
        />
      </div>
    </div>
    <pre class="docs-code">&lt;!-- Binary: done = 1, not done = absent --&gt;
&lt;AkCalendar
  :daily-values="habitMap"
  :max-value="1"
  ...
/&gt;</pre>
  </section>

  <!-- Props -->
  <section class="docs-section reveal reveal-d4">
    <h2 class="docs-section__title">Props</h2>
    <table class="docs-table">
      <thead>
        <tr><th>Prop</th><th>Type</th><th>Default</th></tr>
      </thead>
      <tbody>
        <tr><td><code>year</code></td><td><code>number</code></td><td><code>—</code></td></tr>
        <tr><td><code>month</code></td><td><code>number</code></td><td><code>—</code> (0–11)</td></tr>
        <tr><td><code>selectedDate</code></td><td><code>string</code></td><td><code>—</code></td></tr>
        <tr><td><code>dailyValues</code></td><td><code>Map&lt;string, number&gt;</code></td><td><code>—</code></td></tr>
        <tr><td><code>maxValue</code></td><td><code>number</code></td><td>max in map</td></tr>
        <tr><td><code>futureDatesDisabled</code></td><td><code>boolean</code></td><td><code>true</code></td></tr>
        <tr><td><code>locale</code></td><td><code>string</code></td><td><code>'pt-BR'</code></td></tr>
      </tbody>
    </table>
  </section>

  <!-- Slots -->
  <section class="docs-section reveal reveal-d4">
    <h2 class="docs-section__title">Slots</h2>
    <table class="docs-table">
      <thead>
        <tr><th>Slot</th><th>Scope</th><th>Purpose</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><code>#cell-sub</code></td>
          <td><code>{ date, value, isSelected, isToday }</code></td>
          <td>Sub-label rendered below the day number</td>
        </tr>
        <tr>
          <td><code>#legend</code></td>
          <td>—</td>
          <td>Footer row for legend, totals, etc.</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.cal-demo-frame {
  width: 100%;
  max-width: 380px;
  padding: 20px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--card-radius);
}

.demo-legend {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.demo-legend__swatches {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

.demo-swatch {
  width: 16px;
  height: 12px;
  border-radius: 2px;
}

.demo-swatch:first-child {
  border-top-left-radius: var(--radius-sm);
  border-bottom-left-radius: var(--radius-sm);
}

.demo-swatch:last-of-type {
  border-top-right-radius: var(--radius-sm);
  border-bottom-right-radius: var(--radius-sm);
}

.demo-legend__label {
  font-size: 12px;
  color: var(--text-tertiary);
  margin-left: var(--space-1);
}

.demo-legend__total {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-tertiary);
  font-variant-numeric: tabular-nums;
}
</style>
