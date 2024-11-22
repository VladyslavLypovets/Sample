<script setup>
import { ref } from 'vue'
import UaCompanyNameField from 'shared/UaCompanyNameField'

const company = ref()
</script>

<template>
  <ua-company-name-field v-model="company" />
</template>
