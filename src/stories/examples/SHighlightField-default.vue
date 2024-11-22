<script setup>
import { ref } from 'vue'
import SHighlightField from 'shared/SHighlightField'

const value = ref('')

function colorize(text) {
  return text
    .replace(/ББ/g, '<strong>ББ</strong>')
    .replace(/ВВВ/g, '<em>ВВВ</em>')
    .replace(/ГГ/g, '<span class="text-red">ГГ</span>')
    .replace(/ДД/g, '<span class="text-green">ДД</span>')
}
</script>

<template>
  <s-highlight-field v-model="value" :handler="colorize" />
</template>
