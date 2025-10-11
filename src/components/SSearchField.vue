<script setup>
import {genUniqueFieldName} from '@/utils/genUniqueFieldName'
import { useDisplay } from 'vuetify'
import { computed } from 'vue'

const model = defineModel()
const emit = defineEmits(['blur', 'focus'])

const props = defineProps({
  maxWidth: {
    type: [String, Number]
  },
})

const { mobile } = useDisplay()
const maxWidth = computed(() => props.maxWidth || (mobile.value ? '100%' : '24ch'))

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
    :max-width="maxWidth"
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
