<script setup>
import { useTemplateRef, ref } from 'vue'
import { useDisplay } from 'vuetify'
import { useElementHover } from '@vueuse/core'

const model = defineModel()
const emailField = useTemplateRef('email-field')
const isHovered = useElementHover(emailField)
const { mobile } = useDisplay()
const isFocused = ref(false)

const validRegex = /^(?!.*\.\.)([a-zA-Z0-9._%+-]+)@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

const rules = [
  (v) => (!v?.match(validRegex) && v.length > 0 ? 'Некоректна електронна адреса' : true),
  (v) => (v.length < 6 && v.length > 0 ? 'Електронна пошта повинна містити щонайменше 6 символів' : true),
  (v) => (v.length > 256 && v.length > 0 ? 'Електронна пошта повинна містити не більше 256 символів' : true),
]

function focusHandle() {
  isFocused.value = true
  emailField.value?.resetValidation()
}

async function pasteFromClipboard() {
  const text = await navigator.clipboard.readText();
  blurHandle(text)
  emailField.value.blur()
}

function blurHandle(text) {
  // видалення всього окрім латиниці, цифр і спецсимволів
  const cleanUpRegex = /[^\w\s!@#$%^&*()_+{}\[\]:;"'<>,.?\/\\|`~\-]/g;
  const clearText = text
    .slice(0, 256)
    .replace(/\s+/g, '')
    .replace(cleanUpRegex, "")
    .trim()
    .toLowerCase();

  model.value = clearText;
  isFocused.value = false;
}

function isCloseVisible () {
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
    ref="email-field"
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
    >
    <template #append-inner>
      <v-icon v-if="isCloseVisible()" @click.stop="clear">mdi-close</v-icon>
      <v-icon v-else-if="isHovered || isFocused || mobile" @click.stop="pasteFromClipboard">mdi-clipboard-arrow-down-outline</v-icon>
    </template>
  </v-text-field>
</template>