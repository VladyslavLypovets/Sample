<script setup>
import { ref } from 'vue'

const toggle = ref(false)
</script>

<template>

  <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
   
    <v-btn-toggle>
        <v-btn>Перемикач
          <v-tooltip activator="parent">Текст підказки</v-tooltip>
        </v-btn>
    </v-btn-toggle>

    <v-btn-toggle color="primary">
        <v-btn>Перемикач
          <v-tooltip activator="parent">Текст підказки</v-tooltip>
        </v-btn>
        
    </v-btn-toggle>
        <v-btn-toggle color="warning">
          <v-btn>Перемикач
            <v-tooltip activator="parent">Текст підказки</v-tooltip>
          </v-btn>
    </v-btn-toggle>

    <v-btn-toggle color="error">
        <v-btn>Перемикач
          <v-tooltip activator="parent">Текст підказки</v-tooltip>
        </v-btn>
   </v-btn-toggle>

  </div>

</template>
