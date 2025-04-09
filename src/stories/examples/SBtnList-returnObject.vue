<script setup>
import { ref } from 'vue'

const sBtnListModel = ref({
  icon: 'mdi-numeric-2-box-outline',
  color: 'primary',
  text: 'Текст 2',
  value: 'general'
})
</script>

<template>
  <s-btn-list v-model="sBtnListModel" :hide-selected="false" return-object :items="[
    {
      icon: 'mdi-numeric-1-box-outline',
      text: 'Текст 1',
      value: 'none'
    },
    {
      icon: 'mdi-numeric-2-box-outline',
      color: 'primary',
      text: 'Текст 2',
      value: 'general'
    },
    {
      icon: 'mdi-numeric-3-box-outline',
      color: 'success',
      text: 'Текст 3',
      value: 'success'
    },
    {
      icon: 'mdi-numeric-4-box-outline',
      color: 'warning',
      text: 'Текст 4',
      value: 'warning'
    },
    {
      icon: 'mdi-numeric-5-box-outline',
      color: 'error',
      text: 'Текст 5',
      value: 'error'
    }
  ]" />
</template>