<script setup>
import { ref, defineAsyncComponent } from 'vue'

const STab = defineAsyncComponent(() =>
  import('shared/STab')
)

const tab = ref()
</script>

<template>
  <v-tabs v-model="tab">
    <STab icon="mdi-numeric-1-circle-outline">Перший</STab>
    <STab icon="mdi-numeric-2-circle-outline">Другий</STab>
    <STab icon="mdi-numeric-3-circle-outline">Третій</STab>
  </v-tabs>
</template>