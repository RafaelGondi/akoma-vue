<script setup lang="ts">
/** A row of days to pick from, usually one week. */
import { computed } from 'vue'
import { akomaLabels } from '../labels'
import type { WeekStripDay } from '../types'
import { formatDay, parseDay } from '../utils/dates'

const props = defineProps<{
  /** Selected day, `YYYY-MM-DD` */
  modelValue: string
  days: readonly WeekStripDay[]
  /** Accessible name of the group */
  label: string
}>()

const emit = defineEmits<{ 'update:modelValue': [day: string] }>()

const today = formatDay(new Date())

const items = computed(() =>
  props.days.map((day) => {
    const date = parseDay(day.date)
    const name = date.toLocaleDateString(akomaLabels.locale, { dateStyle: 'full' })
    const detail = day.label ?? day.text
    return {
      ...day,
      number: date.getDate(),
      weekday: day.name ?? date.toLocaleDateString(akomaLabels.locale, { weekday: 'short' }).replace('.', ''),
      name: detail ? `${name}, ${detail}` : name,
    }
  }),
)
</script>

<template>
  <div class="ak-week-strip" role="group" :aria-label="label">
    <button
      v-for="day in items"
      :key="day.date"
      type="button"
      class="ak-week-strip__day"
      :aria-label="day.name"
      :aria-pressed="day.date === modelValue"
      :aria-current="day.date === today ? 'date' : undefined"
      @click="emit('update:modelValue', day.date)"
    >
      <span class="ak-week-strip__weekday">{{ day.weekday }}</span>
      <strong>{{ day.number }}</strong>
      <small v-if="day.text">{{ day.text }}</small>
    </button>
  </div>
</template>

<style scoped>
.ak-week-strip {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: 3px;
}

.ak-week-strip__day {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 9px 0 12px;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: var(--text-xs);
  font-variant-numeric: tabular-nums;
  transition: background-color var(--transition);
}

.ak-week-strip__weekday::first-letter {
  text-transform: uppercase;
}

/* ::first-letter needs a block. */
.ak-week-strip__weekday {
  display: block;
}

.ak-week-strip__day strong {
  font: 700 var(--text-lg) / 1.25 var(--font-display);
}

.ak-week-strip__day small {
  font-size: 11px;
}

.ak-week-strip__day:hover {
  background: var(--bg-muted);
}

.ak-week-strip__day[aria-pressed='true'] {
  background: var(--accent-ink);
  color: var(--accent-contrast);
}

.ak-week-strip__day[aria-current]::after {
  content: '';
  position: absolute;
  bottom: 5px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: currentColor;
}
</style>
