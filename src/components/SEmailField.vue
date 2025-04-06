<script setup>
import { ref, computed } from 'vue'
import { useDisplay } from 'vuetify'

const props = defineProps({
  additionalRules: {
    type: Array,
    default: []
  }
})
const model = defineModel()
const { mobile } = useDisplay()
const isFocused = ref(false)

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
      : true,
    ...props.additionalRules
]

function focusHandle() {
  isFocused.value = true
}

async function pasteFromClipboard() {
  const text = await navigator.clipboard.readText()
  blurHandle(text)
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

const shouldShowIcon = computed(() => {
  return mobile.value || isFocused.value
})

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
    class="field-hover-handle"
    autocomplete="false"
    max-width="56ch"
    v-model="model"
    :rules="rules"
    validate-on="blur"
    @blur="blurHandle(model)"
    @focus="focusHandle()"
  >
    <template #append-inner>
      <v-icon
        v-if="model"
        @click.stop="clear"
        :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : ''}`"
        icon="mdi-close"
      />
      <v-icon
        v-else
        @click.stop="pasteFromClipboard"
        :class="`field-hover-icon ${shouldShowIcon ? 'd-block' : ''}`"
        icon="mdi-clipboard-arrow-down-outline"
      />
    </template>
  </v-text-field>
</template>
