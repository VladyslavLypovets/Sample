<script setup>
import { ref, computed, useTemplateRef, nextTick } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { useElementHover } from '@vueuse/core'

const model = defineModel()
const specialUrlRegex = /^([\w-]+\.)+[\w-]+(:\d+)?(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?(\?[\w\-._~:/?#[\]@!$&'()*+,;=]*)?(#[\w\-]*)?$/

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
      (v) => ((v.length >= 2 && v.length <= 255) || v.length === 0) || 'Довжина URL повинна бути від 2 до 255 символів',
      (v) => /^([\w-]+\.)+[\w-]+(:\d+)?(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?(\?[\w\-._~:/?#[\]@!$&'()*+,;=]*)?(#[\w\-]*)?$/.test(v) || v.length === 0 || 'Неправильний формат URL'
    ]
  },
  validateOn: {
    type: String,
    default: 'blur'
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

  if (isHovered.value || isFocused.value || mobile.value) {
    return model.value ? 'mdi-close' : 'mdi-clipboard-arrow-down-outline'
  }

  return null
})

function inputFormat() {
  isFocused.value = false
  model.value = model.value?.toLowerCase()
    .replace('www.', '') // Видаляємо префікс 'www.'
    .replaceAll('https://', '') // Видаляємо протокол 'https://'
    .replaceAll('http://', '') // Видаляємо протокол 'http://'
    .replace(/[а-яА-ЯёЁїЇєЄіІґҐ]/g, "") // Видаляємо кирилічні літери
    .replace(/\s+/g, ' ') // Замінюємо послідовні пробіли одним пробілом
    .trim() // Видаляємо зайві пробіли та переноси
    .replace(/(\r\n|\n|\r)/gm, ""); // Видаляємо символи нового рядка (\r, \n)
}

function clearField() {
  model.value = null
}

// функція скидування поля у стані помилки
function resetValidation() {
  siteField.value?.resetValidation()
}

// об'єднаний обробник події focus
function handleFocus() {
  resetValidation()
  isFocused.value = true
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
    @focus="handleFocus"
    @blur="inputFormat"
    @paste="pasteHandler"
    @click:prepend-inner="prependInnerOnClick"
    @click:append-inner="appendInnerOnClick"
  />
</template>

<style lang="scss" scoped></style>