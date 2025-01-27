<script setup>

import { ref } from 'vue'
import SPasswordField from 'shared/SPasswordField'

const password = ref('')

</script>

<template>

  <s-password-field v-model="password" max-width="24ch" />
  
</template>
