<script setup>
import { ref, watch, computed } from 'vue'
import { useDisplay } from 'vuetify'
import { useElementHover } from '@vueuse/core'
import SDatePicker from './SDatePicker.vue'
import { format, parse, isToday, isYesterday, isTomorrow } from 'date-fns'
import { uk, ru } from 'date-fns/locale'
import { getWeekdayName } from '@/utils/weekdays.js'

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
  messages: {
    type: Boolean,
    default: false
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

      model.value = format(startDate, 'd.LL.yyyy', { locale: uk }) + ' – ' + format(endDate, 'd.LL.yyyy', { locale: uk })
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

const dateField = ref()
const isHovered = useElementHover(dateField)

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
  //if (date.value) return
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

const message = computed(() => {
  if(!model.value){
    return {
      text: '',
      color: ''
    }
  }
  const date = parse(model.value, 'dd.MM.yyyy', new Date())
  if (isToday(date)) {
    return {
      text: '',
      color: ''
    }
  }
  if (isTomorrow(date)) {
    return {
      text: 'завтра',
      color: 'grey-darken-1'
    }
  }
  if (isYesterday(date)) {
    return {
      text: 'вчора',
      color: 'primary'
    }
  }
  return {
    text: getWeekdayName(date, 'long'),
    color: 'warning'
  }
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
        readonly
        @click="activator(activatorFn)"
        @focus="setActive(true)"
        @blur="setActive(false)"
      >
        <template v-if="mobile || isActive || isHovered || !date" #append-inner>
          <v-icon v-if="date != null" @click.stop="clearField">mdi-close</v-icon>
          <v-icon v-else>{{ fieldIcon }}</v-icon>
        </template>
        <template #details v-if="messages && model">
          <span :class="`text-${message.color}`">{{ message.text }}</span>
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