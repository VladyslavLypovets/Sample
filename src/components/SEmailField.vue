<script setup>
const emit = defineEmits(['update:modelValue'])

const props = defineProps({
  modelValue: {
    type: String
  }
})

var validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
const rules = [(v) => (!v?.match(validRegex) ? 'Некоректна електронна адреса' : true)]

function pasteFromClipboard() {
  navigator.clipboard.readText().then((text) => {
    emit('update:modelValue', text)
  })
}

function clear() {
  emit('update:modelValue', '')
}
</script>

<template>
  <v-text-field
    label="Електронна пошта"
    type="email"
    inputmode="email"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    max-width="56ch"
    maxlength="254"
    :model-value="modelValue"
    :rules="rules"
    validate-on="lazy"
    @update:modelValue="emit('update:modelValue', $event)"
  >
    <template #append-inner>
      <v-icon v-if="modelValue" @click.stop="clear">mdi-close</v-icon>
      <v-icon v-else @click.stop="pasteFromClipboard">mdi-email-outline</v-icon>
    </template>
  </v-text-field>
</template>
