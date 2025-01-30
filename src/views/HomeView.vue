<script setup>
import { ref } from 'vue'
import { useTitle } from '@vueuse/core'
import UaCompanyNameField from '@/components/UaCompanyNameField.vue'

useTitle('Демо сторінка')

const company = ref('Товариство З Обмеженою Відповідальністю "СЛОН БЕТОН"')
</script>

<template>
  <v-container class="d-flex" fluid>
    <ua-company-name-field v-model="company" max-width="50ch" />
  </v-container>
</template>
