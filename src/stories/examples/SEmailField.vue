<script setup>

import { ref } from 'vue'
import SEmailField from 'shared/SEmailField'

const email = ref('slonbeton@ukr.net')

</script>

<template>

  <s-email-field v-model="email" max-width="56ch" />
  
</template>
