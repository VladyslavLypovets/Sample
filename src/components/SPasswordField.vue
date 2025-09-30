<script setup>
import { ref } from 'vue'
import {genUniqueFieldName} from '@/utils/genUniqueFieldName'

const inputType = ref('password')
</script>

<template>
  <v-text-field
    v-bind="$props"
    :type="inputType"
    :append-inner-icon="inputType === 'password' ? 'mdi-eye' : 'mdi-eye-off'"
    @click:append-inner="inputType = inputType === 'password' ? 'text' : 'password'"
    spellcheck="false"
    :name="genUniqueFieldName('password-field')"
    autocorrect="off"
    autocomplete="current-password"
  >
  </v-text-field>
</template>
