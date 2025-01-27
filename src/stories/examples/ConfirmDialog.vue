<script setup>

import { inject } from 'vue'

let confirmDialog = inject('confirmDialog')

// функція confirmDialog повертає promise
async function confirmDelete() {
  let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені, що хочете видалити це?',
    width: 600,
    height: 'auto'
  })

  if (confirm) {
    console.log('Видаліть')
  }
}

</script>

<template>

  <v-btn @click="confirmDelete()">Видалити</v-btn>
  
</template>
