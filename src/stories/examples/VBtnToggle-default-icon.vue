<script setup>
import { ref } from 'vue'

const toggle = ref(false)
</script>

<template>
  
  <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">

    <v-btn-toggle v-model="toggle">
      <v-btn icon="mdi-elephant" />
    </v-btn-toggle>

    <v-btn-toggle v-model="toggle" color="primary">
      <v-btn icon="mdi-elephant" />
    </v-btn-toggle>

    <v-btn-toggle v-model="toggle" color="warning">
      <v-btn icon="mdi-elephant" />
    </v-btn-toggle>

    <v-btn-toggle v-model="toggle" color="error">
      <v-btn icon="mdi-elephant" />
    </v-btn-toggle>

  </div>

</template>
