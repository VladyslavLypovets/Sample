<script setup>
import SSiteField from 'shared/SSiteField'
import { ref } from 'vue'

const site = ref()
</script>

<template>

  <s-site-field v-model="site" max-width="56ch" />
  
</template>