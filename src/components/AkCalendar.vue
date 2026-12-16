<script setup lang="ts">
/**
 * One month. Days may carry an intensity (history), a mark (schedule) and a
 * short text. Weeks start on Monday; names follow `labels.locale`.
 */
import { computed, nextTick, ref, watch } from 'vue'
import AkDateNav from './AkDateNav.vue'
import { akomaLabels } from '../labels'
import type { CalendarDay } from '../types'
import { addDays, addMonths, formatDay, parseDay } from '../utils/dates'

const props = defineProps<{
  /** Selected day, `YYYY-MM-DD` */
  modelValue?: string | null
  /** Visible month, `YYYY-MM`. Without it, the calendar keeps its own. */
  month?: string
  /** Data by `YYYY-MM-DD` */
  days?: Readonly<Record<string, CalendarDay>>
  /** First and last day that can be reached */
  min?: string
  max?: string
  /** Shows days without letting them be picked */
  readonly?: boolean
  /** Ends of the intensity scale: `['Less', 'More']` */
  scale?: readonly [string, string]
}>()

const emit = defineEmits<{
  'update:modelValue': [day: string]
  'update:month': [month: string]
}>()

const today = formatDay(new Date())
const grid = ref<HTMLElement>()

function clampMonth(month: string) {
  if (props.min && month < props.min.slice(0, 7)) return props.min.slice(0, 7)
  if (props.max && month > props.max.slice(0, 7)) return props.max.slice(0, 7)
  return month
}

const own = ref(clampMonth((props.modelValue ?? today).slice(0, 7)))
const visible = computed(() => props.month ?? own.value)

watch(
  () => props.modelValue,
  (day) => {
    if (day && day.slice(0, 7) !== visible.value) goTo(day.slice(0, 7))
  },
)

function goTo(month: string) {
  const next = clampMonth(month)
  if (next === visible.value) return
  own.value = next
  emit('update:month', next)
}

const title = computed(() =>
  parseDay(`${visible.value}-01`).toLocaleDateString(akomaLabels.locale, { month: 'long', year: 'numeric' }),
)

// 1 January 2024 was a Monday.
const weekdays = computed(() =>
  Array.from({ length: 7 }, (_, index) => {
    const name = new Date(2024, 0, 1 + index).toLocaleDateString(akomaLabels.locale, { weekday: 'short' })
    return name.replace('.', '')
  }),
)

const cells = computed(() => {
  const first = parseDay(`${visible.value}-01`)
  const total = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  return Array.from({ length: total }, (_, index) => {
    const date = `${visible.value}-${String(index + 1).padStart(2, '0')}`
    const data = props.days?.[date]
    const name = parseDay(date).toLocaleDateString(akomaLabels.locale, { dateStyle: 'long' })
    const detail = data?.label ?? data?.text
    return {
      date,
      number: index + 1,
      text: data?.text,
      marked: data?.marked,
      level: levelOf(data?.level),
      name: detail ? `${name}, ${detail}` : name,
      outside: (!!props.min && date < props.min) || (!!props.max && date > props.max),
      column: index === 0 ? ((first.getDay() + 6) % 7) + 1 : undefined,
    }
  })
})

/** Steps skip the mid tones, where neither dark nor light text is readable. */
function levelOf(rate = 0) {
  if (!(rate > 0)) return 0
  return rate >= 1 ? 5 : Math.floor(rate * 4) + 1
}

/** One day takes part in the Tab order; arrow keys reach the others. */
const tabStop = computed(() => {
  const open = cells.value.filter((cell) => !cell.outside)
  return (
    open.find((cell) => cell.date === props.modelValue) ??
    open.find((cell) => cell.date === today) ??
    open[0]
  )?.date
})

const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }

async function onKeydown(event: KeyboardEvent, date: string) {
  const step = steps[event.key]
  if (!step) return
  event.preventDefault()
  const next = addDays(date, step)
  if ((props.min && next < props.min) || (props.max && next > props.max)) return
  goTo(next.slice(0, 7))
  await nextTick()
  grid.value?.querySelector<HTMLElement>(`[data-day="${next}"]`)?.focus()
}

let touch: { x: number; y: number } | undefined

function onTouchStart(event: TouchEvent) {
  const point = event.touches[0]
  touch = event.touches.length === 1 && point ? { x: point.clientX, y: point.clientY } : undefined
}

function onTouchEnd(event: TouchEvent) {
  const point = event.changedTouches[0]
  if (!touch || !point) return
  const dx = point.clientX - touch.x
  const dy = Math.abs(point.clientY - touch.y)
  touch = undefined
  // Clearly horizontal only, so the page still scrolls.
  if (Math.abs(dx) <= 56 || Math.abs(dx) <= dy * 1.25) return
  goTo(addMonths(visible.value, dx < 0 ? 1 : -1))
}
</script>

<template>
  <section
    class="ak-calendar"
    :aria-label="title"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <AkDateNav
      :label="title"
      :prev-label="akomaLabels.previousMonth"
      :next-label="akomaLabels.nextMonth"
      :prev-disabled="!!min && visible <= min.slice(0, 7)"
      :next-disabled="!!max && visible >= max.slice(0, 7)"
      @prev="goTo(addMonths(visible, -1))"
      @next="goTo(addMonths(visible, 1))"
    />
    <div ref="grid" class="ak-calendar__grid">
      <span v-for="day in weekdays" :key="day" class="ak-calendar__weekday" aria-hidden="true">{{ day }}</span>
      <component
        :is="readonly ? 'span' : 'button'"
        v-for="cell in cells"
        :key="cell.date"
        class="ak-calendar__day"
        :class="{ 'ak-calendar__day--marked': cell.marked, 'ak-calendar__day--outside': cell.outside }"
        :style="{ gridColumnStart: cell.column }"
        :data-day="cell.date"
        :data-level="cell.level"
        :type="readonly ? undefined : 'button'"
        :role="readonly ? 'img' : undefined"
        :disabled="readonly ? undefined : cell.outside"
        :tabindex="readonly ? undefined : cell.date === tabStop ? 0 : -1"
        :aria-label="cell.name"
        :aria-pressed="readonly ? undefined : cell.date === modelValue"
        :aria-current="cell.date === today ? 'date' : undefined"
        @click="!readonly && emit('update:modelValue', cell.date)"
        @keydown="!readonly && onKeydown($event, cell.date)"
      >
        {{ cell.number }}
        <small v-if="cell.text">{{ cell.text }}</small>
      </component>
    </div>
    <div v-if="scale" class="ak-calendar__scale" aria-hidden="true">
      {{ scale[0] }}
      <i v-for="level in 6" :key="level" :data-level="level - 1" />
      {{ scale[1] }}
    </div>
  </section>
</template>

<style scoped>
.ak-calendar {
  display: grid;
  gap: var(--space-3);
  width: 100%;
}

.ak-calendar__grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 5px;
  text-align: center;
}

.ak-calendar__weekday {
  padding-bottom: 2px;
  color: var(--text-secondary);
  font-size: var(--text-xs);
}

.ak-calendar__weekday::first-letter {
  text-transform: uppercase;
}

.ak-calendar__day {
  position: relative;
  display: grid;
  align-content: center;
  gap: 2px;
  min-height: clamp(44px, 12vw, 60px);
  padding: 0;
  border-radius: 10px;
  color: var(--text);
  font-size: var(--text-md);
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  transition: background-color var(--transition);
}

.ak-calendar__day small {
  font-size: 10px;
  font-weight: 600;
}

button.ak-calendar__day:not(:disabled):hover {
  box-shadow: inset 0 0 0 1px var(--accent-ink);
}

[data-level='0'] {
  background: var(--bg-soft);
}

[data-level='1'] {
  background: color-mix(in srgb, var(--accent) 12%, var(--bg-elevated));
}

[data-level='2'] {
  background: color-mix(in srgb, var(--accent) 24%, var(--bg-elevated));
}

[data-level='3'] {
  background: color-mix(in srgb, var(--accent) 38%, var(--bg-elevated));
}

[data-level='4'] {
  background: color-mix(in srgb, var(--accent-ink) 65%, var(--accent-darker));
  color: var(--accent-contrast);
}

[data-level='5'] {
  background: color-mix(in srgb, var(--accent-darker) 65%, var(--text));
  color: var(--accent-contrast);
}

.ak-calendar__day--marked {
  background: var(--accent-soft);
  color: var(--accent-ink);
}

.ak-calendar__day--marked::after {
  content: '';
  position: absolute;
  bottom: 6px;
  left: calc(50% - 2px);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
}

.ak-calendar__day--outside {
  opacity: 0.45;
}

.ak-calendar__day[aria-current],
button.ak-calendar__day[aria-current]:not(:disabled):hover {
  box-shadow: inset 0 0 0 1.5px currentColor;
}

.ak-calendar__day[aria-pressed='true'] {
  outline: 2px solid var(--accent-ink);
  outline-offset: 1px;
}

.ak-calendar__scale {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  color: var(--text-secondary);
  font-size: var(--text-xs);
}

.ak-calendar__scale i {
  width: 11px;
  height: 11px;
  border-radius: 3px;
}

.ak-calendar__scale i:first-of-type {
  margin-left: 2px;
}

.ak-calendar__scale i:last-of-type {
  margin-right: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .ak-calendar__day {
    transition: none;
  }
}
</style>
