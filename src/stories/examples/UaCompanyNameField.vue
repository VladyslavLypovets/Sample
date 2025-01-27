<script setup>

import { ref } from 'vue'
import UaCompanyNameField from 'shared/UaCompanyNameField'

const company = ref('Товариство З Обмеженою Відповідальністю "СЛОН БЕТОН"')

</script>

<template>

  <ua-company-name-field v-model="company" max-width="50ch" />

</template>
