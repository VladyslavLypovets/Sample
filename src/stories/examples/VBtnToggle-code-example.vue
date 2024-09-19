<script setup>
import { ref } from 'vue'

const toggle = ref(false)
</script>

<template>
  <!-- Іконка текст -->
  <div class="ma-2">
    <v-btn-toggle v-model="toggle">
      <v-btn prepend-icon="mdi-access-point">Кнопка</v-btn>
    </v-btn-toggle>
    <v-btn-toggle v-model="toggle" color="primary">
      <v-btn prepend-icon="mdi-access-point">Кнопка</v-btn>
    </v-btn-toggle>
  </div>

  <!-- Текстова кнопка -->
  <div class="ma-2">
    <v-btn-toggle v-model="toggle">
      <v-btn>Текст</v-btn>
    </v-btn-toggle>
    <v-btn-toggle v-model="toggle" color="primary">
      <v-btn>Текст</v-btn>
    </v-btn-toggle>
  </div>

  <!-- Іконка -->
  <div class="ma-2">
    <v-btn-toggle class="mr-2" v-model="toggle">
      <v-btn icon="mdi-access-point" />
    </v-btn-toggle>
    <v-btn-toggle class="mr-2" v-model="toggle" color="primary">
      <v-btn icon="mdi-access-point" />
    </v-btn-toggle>
    <v-btn-toggle class="mr-2" v-model="toggle" color="success">
      <v-btn icon="mdi-access-point" />
    </v-btn-toggle>
    <v-btn-toggle class="mr-2" v-model="toggle" color="warning">
      <v-btn icon="mdi-access-point" />
    </v-btn-toggle>
    <v-btn-toggle class="mr-2" v-model="toggle" color="error">
      <v-btn icon="mdi-access-point" />
    </v-btn-toggle>
  </div>
</template>
