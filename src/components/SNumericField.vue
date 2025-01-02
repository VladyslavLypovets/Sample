<script setup>
import { useTemplateRef, ref } from 'vue'
import { useDisplay } from 'vuetify'
import { useElementHover } from '@vueuse/core'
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
    type: String,
    default: '20ch'
  },
  prependInnerIcon: {
    type: String,
    default: ''
  }
})

const model = defineModel()
const numericField = useTemplateRef('numeric-field')
const isHovered = useElementHover(numericField)
const { mobile } = useDisplay()
const isFocused = ref(false)

const rules = [
  (v) => (v.length > 0 && v.length <= props.minLength ? `Номер має містити щонайменше ${props.minLength} символів` : true),
  (v) => (v.length > 0 && v.length >= props.maxLength ? `Номер має містити не більше ${props.maxLength} символів` : true),
]


function focusHandle() {
  isFocused.value = true
  numericField.value?.resetValidation()
}

async function pasteFromClipboard() {
  const text = await navigator.clipboard.readText();
  blurHandle(text)
  numericField.value.blur()
}

function blurHandle(text) {
  const clearText = text
    .trim()
    .replace(/\s+/g, '')
    // видаляєм всі символи окрім цифр . ,
    .replace(/[^0-9.,]+/g, "");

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
    :label="props.label"
    :maxlength="props.maxLength"
    :max-width="convertToUnit(props.maxWidth)"
    :prepend-inner-icon="props.prependInnerIcon"
    ref="numeric-field"
    type="text"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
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