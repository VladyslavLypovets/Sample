<script setup>
import { ref, provide  } from 'vue'
import { useTheme } from 'vuetify'
import SSnackbarQueue from '@/components/SSnackbarQueue.vue'

const theme = useTheme()
function toggleTheme() {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}

const messages = ref([])
function notify(msg) {
  messages.value.push(msg)
}
provide('notify', notify)
</script>

<template>
  <v-app>
    <v-app-bar name="app-bar" app>
      <v-app-bar-title>Demo App</v-app-bar-title>
      <v-btn :to="{ name: 'main' }">Main</v-btn>
      <v-btn :to="{ name: 'shared' }">Shared</v-btn>
      <template v-slot:append>
        <v-btn-icon class="mr-2" icon="mdi-theme-light-dark" flat @click="toggleTheme" />
      </template>
    </v-app-bar>
    <v-main>
      <router-view />
      <SSnackbarQueue v-model="messages" />
    </v-main>
  </v-app>
</template>