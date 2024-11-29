<script setup>
import { ref, computed, useTemplateRef, nextTick } from 'vue'
const model = defineModel()

const props = defineProps({
  variant: {
    type: String,
    default: 'underlined'
  }
})

const numberField = useTemplateRef('number-field')
const formatedNumberField = useTemplateRef('formated-number-field')
const isFocused = ref(false)

async function startEdit() {
  isFocused.value = true
  await nextTick()
  numberField.value.focus()
}
</script>

<template>
  <v-number-input
    ref="number-field"
    control-variant=""
    v-if="isFocused"
    v-model="model"
    :variant="props.variant"
  >
  </v-number-input>
  <v-text-field ref="formated-number-field" v-else :variant="props.variant" @focus="startEdit">
  </v-text-field>
</template>

<style lang="scss" scoped></style>
