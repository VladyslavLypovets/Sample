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

const rules = [
  (v) =>
    v?.length > 0 && (v?.length < 2 || v?.length > 60)
      ? 'Введіть від 2 до 60 симв.'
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
    // Todo add logic
  const clearText = text.trim();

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
    @paste.prevent.stop="pasteFromClipboard"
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
