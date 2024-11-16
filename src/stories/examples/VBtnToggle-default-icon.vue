<script setup>
import { ref } from 'vue'

const toggle = ref(false)
</script>

<template>
  
  <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">

    <v-btn-toggle>
        <v-tooltip activator="parent">Текст підказки</v-tooltip>
        <v-btn icon="mdi-elephant"></v-btn>
      </v-btn-toggle>

      <v-btn-toggle color="primary">
        <v-tooltip activator="parent">Текст підказки</v-tooltip>
        <v-btn icon="mdi-elephant"></v-btn>
      </v-btn-toggle>

      <v-btn-toggle color="warning">
        <v-tooltip activator="parent">Текст підказки</v-tooltip>
        <v-btn icon="mdi-elephant"></v-btn>
      </v-btn-toggle>

      <v-btn-toggle color="error">
        <v-tooltip activator="parent">Текст підказки</v-tooltip>
        <v-btn icon="mdi-elephant"></v-btn>
      </v-btn-toggle>

  </div>

</template>
