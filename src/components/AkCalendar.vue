<script setup lang="ts">
import { computed } from 'vue'
import AkIconButton from './AkIconButton.vue'
import { completionShade, completionShadeClass, completionShadeNeedsContrast } from '../utils/completion-shade'

const props = withDefaults(
  defineProps<{
    year: number
    /** 0–11 */
    month: number
    selectedDate?: string
    /** YYYY-MM-DD → numeric value; component normalizes against maxValue */
    dailyValues?: Map<string, number>
    /** Normalisation ceiling; defaults to the maximum value in dailyValues */
    maxValue?: number
    /** Disable dates after today (default: true) */
    futureDatesDisabled?: boolean
    locale?: string
  }>(),
  {
    futureDatesDisabled: true,
    locale: 'pt-BR',
  },
)

const emit = defineEmits<{
  select: [date: string]
  'update:month': [year: number, month: number]
}>()

defineSlots<{
  /** Optional sub-label rendered below the day number */
  'cell-sub'?: (props: {
    date: string
    value: number
    isSelected: boolean
    isToday: boolean
  }) => unknown
  /** Optional footer row (legend, totals, etc.) */
  legend?: () => unknown
}>()

/* ─── Derived date state ────────────────────────────────────── */
const todayStr = computed(() => toDateStr(new Date()))

const isCurrentMonth = computed(() => {
  const now = new Date()
  return props.year === now.getFullYear() && props.month === now.getMonth()
})

/* ─── Headers ───────────────────────────────────────────────── */
const monthTitle = computed(() => {
  const d = new Date(props.year, props.month, 1)
  return d.toLocaleDateString(props.locale, { month: 'long', year: 'numeric' })
})

// Week starting Monday — compute short labels from a known Monday (2024-01-01)
const weekDayLabels = computed(() => {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(2024, 0, 1 + i) // Mon 1 Jan 2024
    const label = d.toLocaleDateString(props.locale, { weekday: 'short' })
    return label.charAt(0).toUpperCase() + label.slice(1, 3).replace('.', '')
  })
})

/* ─── Grid cells ─────────────────────────────────────────────── */
type Cell = { date: string; day: number; value: number } | null

const maxVal = computed(() => {
  if (props.maxValue != null && props.maxValue > 0) return props.maxValue
  if (!props.dailyValues?.size) return 1
  return Math.max(...props.dailyValues.values(), 1)
})

const cells = computed((): Cell[] => {
  const first = new Date(props.year, props.month, 1)
  const last = new Date(props.year, props.month + 1, 0)
  const startPad = (first.getDay() + 6) % 7 // Monday = 0
  const result: Cell[] = []

  for (let i = 0; i < startPad; i++) result.push(null)

  for (let day = 1; day <= last.getDate(); day++) {
    const d = new Date(props.year, props.month, day)
    const date = toDateStr(d)
    result.push({ date, day, value: props.dailyValues?.get(date) ?? 0 })
  }

  return result
})

/* ─── Cell styling ───────────────────────────────────────────── */
function isFuture(date: string): boolean {
  return props.futureDatesDisabled && date > todayStr.value
}

function cellBgClass(cell: NonNullable<Cell>): string {
  if (cell.date === props.selectedDate) return 'ak-cal-cell--selected'
  if (isFuture(cell.date)) return 'ak-cal-cell--future'
  const shade = completionShade(cell.value / maxVal.value)
  return completionShadeClass(shade)
}

function cellTextClass(cell: NonNullable<Cell>): string {
  if (cell.date === props.selectedDate) return ''
  if (isFuture(cell.date)) return ''
  const shade = completionShade(cell.value / maxVal.value)
  return completionShadeNeedsContrast(shade) ? 'ak-cal-cell--contrast' : ''
}

function cellIsToday(date: string): boolean {
  return date === todayStr.value
}

/* ─── Navigation ─────────────────────────────────────────────── */
function prevMonth() {
  const d = new Date(props.year, props.month - 1, 1)
  emit('update:month', d.getFullYear(), d.getMonth())
}

function nextMonth() {
  if (isCurrentMonth.value) return
  const d = new Date(props.year, props.month + 1, 1)
  emit('update:month', d.getFullYear(), d.getMonth())
}

/* ─── Helpers ────────────────────────────────────────────────── */
function toDateStr(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
</script>

<template>
  <div class="ak-calendar">
    <!-- Month navigation -->
    <div class="ak-calendar__nav">
      <AkIconButton label="Mês anterior" size="sm" icon="arrow-left-outline" @click="prevMonth" />
      <span class="ak-calendar__month-label">{{ monthTitle }}</span>
      <AkIconButton
        label="Próximo mês"
        size="sm"
        icon="arrow-right-outline"
        :disabled="isCurrentMonth"
        @click="nextMonth"
      />
    </div>

    <!-- Weekday headers -->
    <div class="ak-calendar__grid">
      <span
        v-for="label in weekDayLabels"
        :key="label"
        class="ak-calendar__weekday"
      >{{ label }}</span>

      <!-- Day cells -->
      <template v-for="(cell, i) in cells" :key="i">
        <div v-if="!cell" class="ak-calendar__cell ak-calendar__cell--empty" />
        <button
          v-else
          type="button"
          class="ak-calendar__cell tap-scale"
          :class="[
            cellBgClass(cell),
            cellTextClass(cell),
            { 'ak-calendar__cell--today': cellIsToday(cell.date) && cell.date !== selectedDate },
            { 'ak-calendar__cell--future': isFuture(cell.date) },
          ]"
          :disabled="isFuture(cell.date)"
          @click="emit('select', cell.date)"
        >
          <span class="ak-calendar__day-num">{{ cell.day }}</span>
          <span v-if="$slots['cell-sub'] && cell.value > 0 && !isFuture(cell.date)" class="ak-calendar__cell-sub">
            <slot
              name="cell-sub"
              :date="cell.date"
              :value="cell.value"
              :is-selected="cell.date === selectedDate"
              :is-today="cellIsToday(cell.date)"
            />
          </span>
        </button>
      </template>
    </div>

    <!-- Optional legend -->
    <div v-if="$slots.legend" class="ak-calendar__legend">
      <slot name="legend" />
    </div>
  </div>
</template>

<style scoped>
.ak-calendar {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: 100%;
}

.ak-calendar__nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-1) 0 var(--space-2);
}

.ak-calendar__month-label {
  font-size: var(--text-md);
  font-weight: 600;
  color: var(--text);
  text-transform: capitalize;
}

.ak-calendar__grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: var(--space-1);
  text-align: center;
}

.ak-calendar__weekday {
  padding: var(--space-1) 0;
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.06em;
  color: var(--text-tertiary);
  text-transform: uppercase;
}

.ak-calendar__cell {
  aspect-ratio: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  border: none;
  cursor: pointer;
  transition: box-shadow var(--transition);
}

.ak-calendar__cell--empty {
  pointer-events: none;
}

.ak-calendar__cell--future {
  opacity: 0.35;
  cursor: default;
}

.ak-calendar__cell--today {
  box-shadow: 0 0 0 2px var(--accent);
}

.ak-cal-cell--selected {
  background: var(--accent);
  color: var(--accent-contrast);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 40%, transparent);
}

.ak-cal-cell--contrast {
  color: var(--accent-contrast);
}

.ak-calendar__cell:not(:disabled):hover:not(.ak-cal-cell--selected) {
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent);
}

.ak-calendar__cell:focus-visible {
  outline: none;
  box-shadow: var(--focus-ring);
}

.ak-calendar__day-num {
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
}

.ak-calendar__cell-sub {
  font-size: 8px;
  line-height: 1;
  margin-top: 2px;
  font-variant-numeric: tabular-nums;
}

.ak-calendar__legend {
  padding-top: var(--space-2);
  border-top: 1px solid var(--border);
}
</style>
