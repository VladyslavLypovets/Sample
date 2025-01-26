<script setup>

import { inject } from 'vue'

const notify = inject('notify')

function sendMultiMessage() {
  notify({
    ua: 'Сповіщення українською мовою',
    ru: 'Оповещение на русском языке',
    color: 'warning',
    lowercase: false,
    width: 600,
    timeout: 4000
  })
}

</script>

<template>

  <s-btn @click="sendMultiMessage()">Мульти-сповіщення</s-btn>
  
</template>
