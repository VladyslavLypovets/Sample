<script setup>

import { replaceEmojis } from 'shared/emojis'

const replacement = {
  '🚀': 'ракета',
  '🔥': 'ВОГОНЬ',
  '☀': 'Сонце️',
  '⚽': 'Футбольний Мяч'
}

const text = `Привіт! 😊😊😊
Це 🚀, а це 🔥, а це ☀️, а це ⚽!
        `
</script>


<template>

  <p class="pre-line">{{ replaceEmojis(text, replacement) }}</p>

</template>


<style scoped>

.pre-line {
  white-space: pre-line;
}

</style>
