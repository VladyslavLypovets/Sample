<script setup>

import { ref } from 'vue'
import SGeolocationField from 'shared/SGeolocationField'

const geo = ref('50.412889, 30.644694')

</script>

<template>

  <s-geolocation-field v-model="geo" max-width="50ch" />
  
</template>
