<script setup>
import {genUniqueFieldName} from '@/utils/genUniqueFieldName'

const model = defineModel()
const emit = defineEmits(['blur', 'focus'])

function formatInput() {
  model.value = model.value.toLocaleLowerCase()
  emit('blur')
}

function clear() {
  model.value = ''
}
</script>

<template>
  <v-text-field
    v-model="model"
    label="Пошук"
    minlength="2"
    maxlength="20"
    max-width="24ch"
    type="search"
    inputmode="search"
    autocapitalize="off"
    spellcheck="false"
    autocorrect="off"
    autocomplete="false"
    hint="Введіть від 2 до 20 симв."
    :name="genUniqueFieldName('search-field')"
    @blur="formatInput"
    @focus="emit('focus')"
  >
    <template #append-inner>
      <v-icon v-if="model" color="deep-orange-darken-4" class="opacity-100" @click.stop="clear">mdi-close</v-icon>
      <v-icon v-else>mdi-magnify</v-icon>
    </template>
  </v-text-field>
</template>
