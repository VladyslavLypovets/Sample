<script setup>
import { ref, defineAsyncComponent } from 'vue'

const STab = defineAsyncComponent(() =>
  import('shared/STab')
)

const tab = ref()
</script>

<template>
  <v-tabs v-model="tab">
    <STab icon="mdi-cog">Налаштування</STab>
    <STab icon="mdi-phone">Телефонія</STab>
    <STab icon="mdi-account">Записник</STab>
  </v-tabs>
</template>