<script setup>
import SBtn from 'shared/SBtn'
</script>

<template>
  <v-toolbar
    title="SLON App"
    height="72"
    elevation="4"
    color="rgba(var(--v-theme-surface), var(--v-high-emphasis-opacity))"
  >
    <v-divider vertical />
    <s-btn icon="mdi-elephant" action auto-height>
      <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
    </s-btn>
    <v-divider vertical />
    <s-btn icon="mdi-elephant" action auto-height>
      <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
    </s-btn>
    <v-divider vertical />
    <s-btn icon="mdi-elephant" action auto-height>
      <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
    </s-btn>
    <v-divider vertical />
    <s-btn class="mr-0" icon="mdi-elephant" action auto-height>
      <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
    </s-btn>
  </v-toolbar>
</template>
