<script setup>
import { ref, computed } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import {genUniqueFieldName} from '@/utils/genUniqueFieldName'

const props = defineProps({
  label: {
    type: String,
    default: 'Номер'
  },
  minLength: {
    type: Number,
    default: 8
  },
  maxLength: {
    type: Number,
    default: 12
  },
  maxWidth: {
    type: [String, Number],
    default: '20ch'
  },
  prependInnerIcon: {
    type: String,
    default: ''
  }
})

const model = defineModel()
const { mobile } = useDisplay()
const isFocused = ref(false)

const rules = [
  (v) =>
    v?.length > 0 && v?.length < props.minLength ? `Не менше ${props.minLength} символів` : true,
  (v) => (v?.length > props.maxLength ? `Не більше ${props.maxLength} символів` : true)
]

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText()
    blurHandle(text)
  } catch (error) {
    console.error('Помилка буфера обміну:', error)
  }
}

function blurHandle(text) {
  const clearText = text
    ?.trim()
    .replace(/\s+/g, '')
    .replace(/[^0-9.,]+/g, '')

  model.value = clearText
  isFocused.value = false
}

function clear() {
  model.value = null
}

const shouldShowIcon = computed(() => {
  return (mobile.value  || isFocused.value)
})
</script>

<template>
  <v-text-field
    :label="props.label"
    :maxlength="props.maxLength"
    :max-width="convertToUnit(props.maxWidth)"
    :prepend-inner-icon="props.prependInnerIcon"
    type="number"
    inputmode="numeric"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    class="field-hover-handle"
    v-model="model"
    :rules="rules"
    validate-on="blur"
    :name="genUniqueFieldName('numeric-field')"
    @blur="blurHandle(model)"
    @focus="isFocused = true"
  >
    <template #append-inner>
      <v-icon v-if="model" :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : '' }`" @click.stop="clear" icon="mdi-close" />
      <v-icon
        v-else
        :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : '' }`"
        @click.stop="pasteFromClipboard"
        icon="mdi-clipboard-arrow-down-outline"
      />
    </template>
  </v-text-field>
</template>
