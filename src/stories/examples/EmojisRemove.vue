<script setup>

import { removeEmojis } from 'shared/emojis'

const text = `Привіт! 😊😊😊 Це тестовий текст з використанням emoji 🚀.
 Ми перевіряємо, як працює функція по видаленню emoji з текста 🔥🚀☀️🍕🎉😍💡📅✈️⚽🐱❤️😂🔥`

</script>


<template>

  <p>{{ removeEmojis(text) }}</p>

</template>
