<script setup>
import { ref, computed } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'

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
const isHovered = ref(false)
const isFocused = ref(false)

const shouldShowCloseIcon = computed(() => {
  return model.value && (mobile.value || isHovered.value || isFocused.value)
})

const shouldShowPasteIcon = computed(() => {
  return !model.value && (mobile.value || isHovered.value || isFocused.value)
})

const rules = [
  (v) =>
    v?.length > 0 && v?.length < props.minLength ? `Не менше ${props.minLength} символів` : true,
  (v) => (v?.length > props.maxLength ? `Не більше ${props.maxLength} символів` : true)
]

function setHover(state) {
  isHovered.value = state
}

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
</script>

<template>
  <v-text-field
    :label="props.label"
    :maxlength="props.maxLength"
    :max-width="convertToUnit(props.maxWidth)"
    :prepend-inner-icon="props.prependInnerIcon"
    type="text"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    v-model="model"
    :rules="rules"
    validate-on="blur"
    @blur="blurHandle(model)"
    @focus="isFocused = true"
    @mouseenter="setHover(true)"
    @mouseleave="setHover(false)"
  >
    <template #append-inner>
      <v-icon v-if="shouldShowCloseIcon" @click.stop="clear" icon="mdi-close" />
      <v-icon
        v-else-if="shouldShowPasteIcon"
        @click.stop="pasteFromClipboard"
        icon="mdi-clipboard-arrow-down-outline"
      />
    </template>
  </v-text-field>
</template>
