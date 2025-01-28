<script setup>
import { ref, computed } from 'vue'
import { useDisplay } from 'vuetify'

const model = defineModel()
const { mobile } = useDisplay()
const isFocused = ref(false)
const isHovered = ref(false)

const validRegex = /^(?!.*\.\.)([a-zA-Z0-9._%+-]+)@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/

const rules = [
  (v) => (!v?.match(validRegex) && v?.length > 0 ? 'Некоректна електронна адреса' : true),
  (v) =>
    v?.length < 6 && v?.length > 0
      ? 'Електронна пошта повинна містити щонайменше 6 символів'
      : true,
  (v) =>
    v?.length > 256 && v?.length > 0
      ? 'Електронна пошта повинна містити не більше 256 символів'
      : true
]

function setHover(state) {
  isHovered.value = state
}

function focusHandle() {
  isFocused.value = true
}

const shouldShowCloseIcon = computed(() => {
  return (mobile.value || isHovered.value || isFocused.value) && model.value
})

const shouldShowPasteIcon = computed(() => {
  return (mobile.value || isHovered.value || isFocused.value) && !model.value
})

async function pasteFromClipboard() {
  const text = await navigator.clipboard.readText()
  blurHandle(text)
  emailField.value.blur()
}

function blurHandle(text) {
  // видалення всього окрім латиниці, цифр і спецсимволів
  const cleanUpRegex = /[^\w\s!@#$%^&*()_+{}\[\]:;"'<>,.?\/\\|`~\-]/g
  const clearText = text
    .slice(0, 256)
    .replace(/\s+/g, '')
    .replace(cleanUpRegex, '')
    .trim()
    .toLowerCase()

  model.value = clearText
  isFocused.value = false
}

function isCloseVisible() {
  if (mobile.value) {
    return model.value ? true : false
  } else if (model.value) {
    return isHovered.value || isFocused.value ? true : false
  }
  return false
}

function clear() {
  model.value = ''
}
</script>

<template>
  <v-text-field
    label="Електронна пошта"
    prepend-inner-icon="mdi-email-outline"
    type="email"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    max-width="56ch"
    v-model="model"
    :rules="rules"
    validate-on="blur"
    @blur="blurHandle(model)"
    @focus="focusHandle()"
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
