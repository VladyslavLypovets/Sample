<script setup>
import { inject } from 'vue'

let confirmDialog = inject('confirmDialog')

// Функція confirmDialog повертає Promise
async function confirmDelete() {
  let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені, що хочете видалити номер?',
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
