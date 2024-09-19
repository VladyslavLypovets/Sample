<script setup>
import { ref } from 'vue'
import SBtn from 'shared/SBtn'

const toggle = ref(false)
</script>

<template>
  <v-btn-toggle class="mr-2" v-model="toggle">
    <s-btn icon="mdi-access-point"></s-btn>
  </v-btn-toggle>
  <v-btn-toggle class="mr-2" v-model="toggle">
    <s-btn icon="mdi-access-point" color="primary" />
  </v-btn-toggle>
  <v-btn-toggle class="mr-2" v-model="toggle">
    <s-btn icon="mdi-access-point" color="success" />
  </v-btn-toggle>
  <v-btn-toggle class="mr-2" v-model="toggle">
    <s-btn icon="mdi-access-point" color="warning" />
  </v-btn-toggle>
  <v-btn-toggle class="mr-2" v-model="toggle">
    <s-btn icon="mdi-access-point" color="error" />
  </v-btn-toggle>
</template>
