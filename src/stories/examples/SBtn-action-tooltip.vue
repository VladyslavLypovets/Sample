<script setup>
import SBtn from 'shared/SBtn'
</script>

<template>
  <s-btn icon="mdi-elephant" action>
    <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
  </s-btn>
  <s-btn class="ml-2" icon="mdi-elephant" color="success" action>
    <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
  </s-btn>
  <s-btn class="ml-2" icon="mdi-elephant" color="warning" action>
    <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
  </s-btn>
  <s-btn class="ml-2" icon="mdi-elephant" color="error" action>
    <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
  </s-btn>
</template>
