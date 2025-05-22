<script setup>

import { ref } from 'vue'
import SAddressField from 'shared/SAddressField'

const address = ref('Україна, 21021, Вінницька область, місто Вінниця, ВУЛИЦЯ В.ПОРИКА, будинок 8')

</script>

<template>

  <s-address-field v-model="address" max-width="64ch"/>
  
</template>
