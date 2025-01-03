<script setup>
import { ref } from 'vue'
import SGeolocationField from 'shared/SGeolocationField'

const geo = ref()
</script>

<template>

  <s-geolocation-field v-model="geo" max-width="50ch" />
  
</template>
