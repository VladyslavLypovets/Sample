<script setup>
import { inject } from 'vue'

const notify = inject('notify')

function sendMessage() {
  notify({
    ua: 'Повідомлення українською мовою',
    ru: 'Сообщение на русском языке',
    color: 'warning',
    lowercase: false,
    width: 600
  })
}
</script>

<template>
  <!-- Деякий код -->
  <v-btn @click="sendMessage()">Надіслати</v-btn>
</template>
