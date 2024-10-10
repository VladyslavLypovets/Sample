<script setup>
import { ref, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { useElementHover } from '@vueuse/core'
import SDatePicker from './SDatePicker.vue'

const model = defineModel()
defineProps({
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
  }
})

const { mobile } = useDisplay()

const date = ref()
watch(
  date,
  (value) => {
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
</script>

<template>
  <s-date-picker v-model="date" :quickDates="quickDates">
    <template #activator="{ props: { onClick: activatorFn } }">
      <v-text-field
        ref="dateField"
        class="s-date-field"
        v-model="model"
        label="Дата"
        width="12.6ch"
        :disabled="disabled"
        readonly
        @click="activator(activatorFn)"
        @focus="setActive(true)"
        @blur="setActive(false)"
      >
        <template v-if="mobile || isActive || isHovered || !date" #append-inner>
          <v-icon v-if="date != null" @click.stop="clearField">mdi-close</v-icon>
          <v-icon v-else>mdi-calendar</v-icon>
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
