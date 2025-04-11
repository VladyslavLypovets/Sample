<script setup>

import { ref } from 'vue'
import SLeadNameField from 'shared/SLeadNameField'

const name = ref('Прб ЗЕЛЕНСЬКИЙ ВОЛОДИМИР Олександрович ПрезиДент')

</script>

<template>

<s-lead-name-field v-model="name" max-width="60ch"/>

</template>