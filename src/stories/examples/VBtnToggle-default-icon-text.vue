<script setup>
import { ref } from 'vue'

const toggle = ref(false)
</script>

<template>

  <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">

    <v-btn-toggle v-model="toggle">
      <v-btn prepend-icon="mdi-elephant">Перемикач</v-btn>
    </v-btn-toggle>

    <v-btn-toggle v-model="toggle" color="primary">
      <v-btn prepend-icon="mdi-elephant">Перемикач</v-btn>
    </v-btn-toggle>

    <v-btn-toggle v-model="toggle" color="warning">
      <v-btn prepend-icon="mdi-elephant">Перемикач</v-btn>
    </v-btn-toggle>

    <v-btn-toggle v-model="toggle" color="error">
        <v-btn prepend-icon="mdi-elephant">Перемикач</v-btn>
    </v-btn-toggle>

  </div>

</template>
