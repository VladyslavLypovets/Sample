<script setup>

import SSiteField from 'shared/SSiteField'
import { ref } from 'vue'

const site = ref('https://slonbeton.com.ua')

</script>

<template>

  <s-site-field v-model="site" max-width="56ch" />
  
</template>