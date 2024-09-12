<script setup>
import { inject } from 'vue'

const notify = inject('notify')
</script>

<template>
  <!-- Деякий код -->
  <v-btn @click="notify({
    ua: "Тестове повідомлення",
    ru: "Тестовое сообщение",
    color: "primary"
  })">Надіслати</v-btn>
</template>