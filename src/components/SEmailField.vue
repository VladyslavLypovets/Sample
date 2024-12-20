<script setup>
import { useTemplateRef, nextTick } from 'vue'

const model = defineModel()
const emailField = useTemplateRef('email-field')

const validRegex = /^(?!.*\.\.)([a-zA-Z0-9._%+-]+)@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

const rules = [
  (v) => (!v?.match(validRegex) && v.length > 0 ? 'Некоректна електронна адреса' : true),
  (v) => (v.length < 6 && v.length > 0 ? 'Електронна пошта повинна містити щонайменше 6 символів' : true),
  (v) => (v.length > 256 && v.length > 0 ? 'Електронна пошта повинна містити не більше 256 символів' : true),
]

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
}

function clear() {
  model.value = ''
}
</script>

<template>
  <v-text-field
    label="Електронна пошта"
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
    >
    <template #append-inner>
      <v-icon v-if="model" @click.stop="clear">mdi-close</v-icon>
      <v-icon v-else @click.stop="pasteFromClipboard">mdi-email-outline</v-icon>
    </template>
  </v-text-field>
</template>