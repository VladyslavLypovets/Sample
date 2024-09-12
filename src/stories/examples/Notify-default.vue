<script setup>
import { inject } from 'vue'

const notify = inject('notify')

function sendMessage() {
  notify({
    text: 'Тестове повідомлення',
    color: 'primary'
  })
}
</script>

<template>
  <!-- Деякий код -->
  <v-btn @click="sendMessage()">Надіслати</v-btn>
</template>
