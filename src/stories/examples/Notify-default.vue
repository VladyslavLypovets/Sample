<script setup>

import { inject } from 'vue'

const notify = inject('notify')

function sendMessage() {
  notify({
    text: 'Текстове сповіщення',
    color: 'primary',
    lowercase: true,
    width: 400,
    timeout: 4000
  })
}

</script>

<template>

  <s-btn @click="sendMessage()">Сповіщення</s-btn>
  
</template>
