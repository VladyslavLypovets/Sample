<script setup>
import { inject } from 'vue'

const notify = inject('notify')
</script>

<template>
  <!-- Деякий код -->
  <v-btn @click="notify({
    text: "Тестове повідомлення",
    color: "primary"
  })">Надіслати</v-btn>
</template>