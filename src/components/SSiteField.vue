<script setup>
import { ref, computed, useTemplateRef, nextTick } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { useElementHover } from '@vueuse/core'

const model = defineModel()
const specialUrlRegex = /^[\w-]+\.[a-zA-Z]{2,}(\/[\w-:?#]*)?$/

const props = defineProps({
  label: {
    type: String,
    default: 'Вебсайт'
  },
  maxlength: {
    type: Number,
    default: 255
  },
  maxWidth: {
    type: [String, Number],
    default: '56ch'
  },
  rules: {
    type: Array,
    default: () => [
      (v) => (v.length >= 2 && v.length <= 255) || 'Довжина URL повинна бути від 2 до 255 символів',
      (v) => /^[\w-]+\.[a-zA-Z]{2,}(\/[\w-:?#]*)?$/.test(v) || 'Неправильний формат URL'
    ]
  },
  validateOn: {
    type: String,
    default: 'lazy'
  }
})

const siteField = useTemplateRef('site-field')
const isHovered = useElementHover(siteField)

const { mobile } = useDisplay()
const isFocused = ref(false)

const prependInnerIcon = computed(() => {
  return model.value ? 'mdi-open-in-new' : 'mdi-web'
})
const appendInnerIcon = computed(() => {
  if (mobile.value) {
    if (model.value && !isFocused.value) {
      return 'mdi-close'
    }
  }

  if (isHovered.value || isFocused.value) {
    return model.value ? 'mdi-close' : 'mdi-clipboard-arrow-down-outline'
  }

  return null
})

function inputFormat() {
  isFocused.value = false

  try {
    const url = new URL(model.value)
    model.value = url.hostname
  } catch {}
}

function clearField() {
  model.value = null
}

function prependInnerOnClick() {
  if (model.value && specialUrlRegex.test(model.value)) {
    try {
      const url = new URL(`https://${model.value}`)
      window.open(url, '_blank')
    } catch {}
  }
}

function appendInnerOnClick() {
  if (model.value) {
    clearField()
    return
  }

  pasteFromClipboard()
}

function pasteFromClipboard() {
  navigator.clipboard.readText().then(async (text) => {
    model.value = text
    await nextTick()
    siteField.value?.blur()
  })
}

async function pasteHandler(event) {
  model.value = event.clipboardData.getData('text/plain')
  await nextTick()
  siteField.value?.blur()
}
</script>

<template>
  <v-text-field
    v-model="model"
    ref="site-field"
    type="url"
    inputmode="url"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    :label="props.label"
    :maxlength="props.maxlength"
    :max-width="convertToUnit(props.maxWidth)"
    :prepend-inner-icon="prependInnerIcon"
    :append-inner-icon="appendInnerIcon"
    :rules="props.rules"
    :validate-on="validateOn"
    @focus="isFocused = true"
    @blur="inputFormat"
    @paste="pasteHandler"
    @click:prepend-inner="prependInnerOnClick"
    @click:append-inner="appendInnerOnClick"
  />
</template>

<style lang="scss" scoped></style>
