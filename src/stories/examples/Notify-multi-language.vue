<script setup>
import { inject } from 'vue'

const notify = inject('notify')

function sendMessage() {
  notify({
    ua: 'Тестове повідомлення',
    ru: 'Тестовое сообщение',
    color: 'primary'
  })
}
</script>

<template>
  <!-- Деякий код -->
  <v-btn @click="sendMessage()">Надіслати</v-btn>
</template>
