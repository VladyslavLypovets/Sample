<script setup>
import { ref, watch, computed } from 'vue'
import { useDisplay } from 'vuetify'
import SDatePicker from './SDatePicker.vue'
import { format, parse, isValid } from 'date-fns'
import { uk, ru } from 'date-fns/locale'
import {genUniqueFieldName} from '@/utils/genUniqueFieldName'


const model = defineModel()
const props = defineProps({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  },
  disabled: {
    type: Boolean,
    default: false
  },
  quickDates: {
    type: Array,
    default: () => [],
    validator(value) {
      return value.every((v) =>
        [
          'day-before-yesterday',
          'yesterday',
          'today',
          'tomorrow',
          'day-after-tomorrow',
          'day-after-after-tomorrow',
          'in-week',
          'in-two-weeks',
          'in-three-weeks',
          'in-month',
          'in-two-months',
          'in-year',

          //
          'today-and-tomorrow',
          'yesterday-and-today',
          'yesterday-to-tomorrow',
          'next-two-days',
          'next-week',
          'next-two-weeks',
          'next-thirty-days',
          'last-two-days',
          'last-week',
          'last-two-weeks',
          'last-month',
          'last-two-months',
          'last-three-months',
          'last-six-months',
          'last-year',

          //
          'previous-two-days',
          'previous-week',
          'previous-two-weeks',
          'previous-month',
          'previous-two-months',
          'previous-three-months',
          'previous-six-months',
          'previous-year'
        ].includes(v)
      )
    }
  },
  multiple: [Number, Boolean, String],
  allowedDates: [Array],
  min: [String],
  max: [String],
  rules: {
    type: Array,
    default: () => []
  }
})

const { mobile } = useDisplay()

const date = ref()
watch(
  date,
  (value) => {
    if (props.multiple == 'range' && Array.isArray(value)) {
      let startDate = value[0]
      let endDate = value[value.length - 1]

      model.value =
        format(startDate, 'd.LL.yyyy', { locale: uk }) +
        ' – ' +
        format(endDate, 'd.LL.yyyy', { locale: uk })
      return
    }

    if (Array.isArray(value)) {
      model.value = value.length
      return
    }

    value = value?.toLocaleString('uk-UA').substring(0, 10)

    if (value) {
      model.value = value
    }
  },
  { immediate: true }
)

watch(
  model,
  (value) => {
    if (!value || typeof value !== 'string') return

    var parsedDate = parse(value, 'dd.MM.yyyy', new Date())
    var isDateValid = isValid(parsedDate)

    if (isDateValid) {
      date.value = parsedDate
    } else {
      console.warn('Некоректна дата: ', value)
    }
  },
  { immediate: true }
)

const dateField = ref()
const isHovered = ref(false)
function setHover(state) {
  isHovered.value = state
}

const shouldShowCloseIcon = computed(() => {
  return mobile.value || isActive.value || isHovered.value ? 'mdi-close' : ''
})

const isActive = ref(false)
function setActive(value) {
  if (!mobile.value) {
    isActive.value = value
  }
}

function clearField() {
  if (date.value) {
    model.value = null
    date.value = null
  }
}

function activator(activator) {
  activator()
}

const fieldIcon = computed(() => {
  if (props.multiple == 'range') {
    return 'mdi-calendar-range'
  }

  if (props.multiple) {
    return 'mdi-calendar-multiselect'
  }
  return 'mdi-calendar'
})

const fieldSufix = computed(() => {
  if (props.multiple == 'range') return undefined
  return Array.isArray(date.value) ? 'дн' : undefined
})

const fieldWidth = computed(() => {
  return props.multiple == 'range' ? '24ch' : '12.6ch'
})
</script>

<template>
  <s-date-picker
    v-model="date"
    :quickDates="quickDates"
    :multiple="multiple"
    :allowedDates="allowedDates"
    :min="min"
    :max="max"
  >
    <template #activator="{ props: { onClick: activatorFn } }">
      <v-text-field
        ref="dateField"
        class="s-date-field"
        v-model="model"
        :label="multiple ? 'Дати' : 'Дата'"
        :width="fieldWidth"
        :disabled="disabled"
        :suffix="fieldSufix"
        :rules="rules"
        :name="genUniqueFieldName('date-field')"
        readonly
        @click="activator(activatorFn)"
        @focus="setActive(true)"
        @blur="setActive(false)"
        @mouseenter="setHover(true)"
        @mouseleave="setHover(false)"
      >
        <template #append-inner>
          <v-icon v-if="date != null" @click.stop="clearField" :icon="shouldShowCloseIcon" />
          <v-icon v-else>{{ fieldIcon }}</v-icon>
        </template>
        <template #details>
          <slot name="details" />
        </template>
      </v-text-field>
    </template>
  </s-date-picker>
</template>

<style lang="scss">
.s-date-field {
  .v-field__input {
    padding-inline: unset;
  }
}
</style>
