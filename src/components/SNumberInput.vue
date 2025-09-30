<script setup>
import { ref, computed, nextTick } from 'vue'
import {genUniqueFieldName} from '@/utils/genUniqueFieldName'

const model = defineModel()

const props = defineProps({
  label: {
    type: String
  },
  variant: {
    type: String,
    default: 'underlined'
  },
  displayPrecision: {
    type: Number,
    default: 2
  },
  roundingValue: {
    type: Number
  },
  roundingMethod: {
    type: String,
    validator(value) {
      return ['nearest', 'floor', 'ceil'].includes(value)
    }
  },
  inputmode: {
    type: String,
    validator(value) {
      return ['numeric', 'decimal'].includes(value)
    },
    default: 'decimal'
  },
  validateOn: String,
  rules: Array,
  min: Number,
  max: Number,
  step: Number,
  prefix: String,
  suffix: String,
  hint: String
})

const numberField = ref(null)
const isFocused = ref(false)

async function startEdit() {
  isFocused.value = true
  await nextTick()
  numberField.value.focus()
}

async function stopEdit() {
  isFocused.value = false
}

const formattedValue = computed(() => {
  var value = formatValue(model.value)
  model.value = value

  var result = new Intl.NumberFormat('ua-UK', {
    minimumFractionDigits: props.inputmode == 'numeric' ? 0 : props.displayPrecision,
    maximumFractionDigits: props.inputmode == 'numeric' ? 0 : props.displayPrecision
  }).format(value)

  return result == 'не число' ? null : result
})

function formatValue(value) {
  const applyRounding = (val) => {
    const methods = {
      nearest: Math.round,
      floor: Math.floor,
      ceil: Math.ceil
    }
    const method = methods[props.roundingMethod]
    return method ? method(val / props.roundingValue) * props.roundingValue : val
  }

  if (props.inputmode === 'numeric') {
    return parseInt(props.roundingMethod && props.roundingValue ? applyRounding(value) : value)
  }

  if (props.roundingMethod && props.roundingValue) {
    const roundedValue = applyRounding(value)
    return roundNumber(roundedValue, props.displayPrecision)
  }

  return value
}

function roundNumber(value, precision) {
  const factor = Math.pow(10, precision)
  return Math.round(value * factor) / factor
}
</script>

<template>
  <v-number-input
    v-if="isFocused"
    ref="numberField"
    control-variant="stacked"
    v-model="model"
    v-click-outside="stopEdit"
    :variant="props.variant"
    :label="props.label"
    :hide-spin-buttons="true"
    :min="props.min"
    :max="props.max"
    :step="props.step"
    :inputmode="props.inputmode"
    :rules="props.rules"
    :validate-on="props.validateOn"
  />
  <v-text-field
    v-else
    :model-value="formattedValue"
    :variant="props.variant"
    :label="props.label"
    :prefix="props.prefix"
    :suffix="props.suffix"
    :hint="props.hint"
    :rules="props.rules"
    :validate-on="props.validateOn"
    :name="genUniqueFieldName('number-field')"
    @focus="startEdit"
  />
</template>

<style lang="scss" scoped></style>
