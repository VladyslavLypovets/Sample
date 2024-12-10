<script setup>
import { ref, computed, useTemplateRef, nextTick } from 'vue'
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
      return value.every((v) => ['nearest', 'floor', 'ceil'].includes(v))
    }
  },
  inputMode: {
    type: String,
    validator(value) {
      return value.every((v) => ['numeric', 'decimal'].includes(v))
    }
  },
  validateOn: String,
  rules: Array,
  min: Number,
  max: Number,
  step: Number,
  prefix: String,
  suffix: String,
  hint: String,
})

const numberField = useTemplateRef('number-field')
const formatedNumberField = useTemplateRef('formated-number-field')
const isFocused = ref(false)

async function startEdit() {
  isFocused.value = true
  await nextTick()
  numberField.value.focus()
}

async function stopEdit() {
  console.log('onClickOutside')
  isFocused.value = false
}

const formattedValue = computed(() => {
  var result = new Intl.NumberFormat('ua-UK', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 20
  }).format(model.value)
  console.log(result)
  return result == 'не число' ? null : result
})
</script>

<template>
  <v-number-input
    v-if="isFocused"
    ref="number-field"
    control-variant="stacked"
    v-model="model"
    v-click-outside="stopEdit"
    :variant="props.variant"
    :label="props.label"
    :hide-spin-buttons="true"
    :min="props.min"
    :max="props.max"
    :step="props.step"
    :validate-on="validateOn"
  />
  <v-text-field
    v-else
    ref="formated-number-field"
    :model-value="formattedValue"
    :variant="props.variant"
    :label="props.label"
    :prefix="props.prefix"
    :suffix="props.suffix"
    :hint="props.hint"
    :rules="props.rules"
    @focus="startEdit"
  />
</template>

<style lang="scss" scoped></style>
