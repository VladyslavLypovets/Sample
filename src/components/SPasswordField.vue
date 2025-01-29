<script setup>
import { ref } from 'vue'

const inputType = ref('password')
</script>

<template>
  <v-text-field
    v-bind="$props"
    :type="inputType"
    :append-inner-icon="inputType === 'password' ? 'mdi-eye' : 'mdi-eye-off'"
    @click:append-inner="inputType = inputType === 'password' ? 'text' : 'password'"
    spellcheck="false"
    autocorrect="off"
    autocomplete="current-password"
  >
  </v-text-field>
</template>
