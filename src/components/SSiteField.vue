<script>
export const specialUrlRegex =
  /^([\w-]+\.)+[\w-]+(:\d+)?(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?(\?[\w\-._~:/?#[\]@!$&'()*+,;=]*)?(#[\w\-]*)?$/
</script>

<script setup>
import { ref, computed } from 'vue'
import { useDisplay } from 'vuetify'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'

const model = defineModel()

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
      (v) =>
        (v?.length >= 2 && v?.length <= 255) ||
        !v?.length ||
        'Довжина URL повинна бути від 2 до 255 символів',
      (v) => specialUrlRegex.test(v) || !v?.length || 'Неправильний формат URL'
    ]
  },
  validateOn: {
    type: String,
    default: 'blur'
  }
})

const { mobile } = useDisplay()
const isFocused = ref(false)
const isHovered = ref(false)

const shouldShowCloseIcon = computed(() => {
  return (mobile.value || isHovered.value || isFocused.value) && model.value
})

const shouldShowPasteIcon = computed(() => {
  return (mobile.value || isHovered.value || isFocused.value) && !model.value
})

const prependInnerIcon = computed(() => {
  return model.value ? 'mdi-open-in-new' : 'mdi-web'
})

function setHover(state) {
  isHovered.value = state
}

function inputFormat() {
  isFocused.value = false
  if (!model.value) return

  model.value = model.value
    ?.toLowerCase()
    .replace('www.', '') // Видаляємо префікс 'www.'
    .replaceAll('https://', '') // Видаляємо протокол 'https://'
    .replaceAll('http://', '') // Видаляємо протокол 'http://'
    .replace(/[а-яА-ЯёЁїЇєЄіІґҐ]/g, '') // Видаляємо кирилічні літери
    .replace(/\s+/g, ' ') // Замінюємо послідовні пробіли одним пробілом
    .trim() // Видаляємо зайві пробіли та переноси
    .replace(/(\r\n|\n|\r)/gm, '') // Видаляємо символи нового рядка (\r, \n)
}

function clearField() {
  model.value = null
}

// функція скидування поля у стані помилки
function resetValidation() {
  siteField.value?.resetValidation()
}

function handleFocus() {
  isFocused.value = true
}

function prependInnerOnClick() {
  if (model.value && specialUrlRegex.test(model.value)) {
    try {
      window.open(`https://${model.value}`, '_blank')
    } catch {}
  }
}

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText()
    model.value = text
  } catch (error) {
    console.error('Помилка доступу до буфера обміну:', error)
  }
}

function appendInnerOnClick() {
  if (model.value) {
    clearField()
    return
  }

  pasteFromClipboard()
}
</script>

<template>
  <v-text-field
    v-model="model"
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
    :rules="props.rules"
    :validate-on="props.validateOn"
    @focus="handleFocus"
    @blur="inputFormat"
    @mouseenter="setHover(true)"
    @mouseleave="setHover(false)"
    @click:prepend-inner="prependInnerOnClick"
  >
    <template #append-inner>
      <v-icon v-if="shouldShowCloseIcon" @click.stop="clearField" icon="mdi-close" />
      <v-icon
        v-else-if="shouldShowPasteIcon"
        @click.stop="pasteFromClipboard"
        icon="mdi-clipboard-arrow-down-outline"
      />
    </template>
  </v-text-field>
</template>
