<script setup>
import { ref, provide, useTemplateRef } from 'vue'
import { useTheme } from 'vuetify'
import SSnackbarQueue from '@/components/SSnackbarQueue.vue'
import AudioPlayer from './components/AudioPlayer.vue'
import ConfirmDialog from './components/ConfirmDialog.vue'

const theme = useTheme()
function toggleTheme() {
  theme.global.name.value = theme.global.current.value.dark ? 'light' : 'dark'
}

// notify
const messages = ref([])
function notify(msg) {
  messages.value.push(msg)
}
provide('notify', notify)

// playAudio
const audioPlayer = useTemplateRef('audio-player')
function playAudio(url) {
  audioPlayer.value.playAudio(url)
}
provide('playAudio', playAudio)

// confirmDialog
const confirmDialogRef = useTemplateRef('confirm-dialog')

function confirmDialog(payload) {
  return confirmDialogRef.value.show(payload)
}
provide('confirmDialog', confirmDialog)
</script>

<template>
  <v-app>
    <v-app-bar name="app-bar" app>
      <v-app-bar-title>Demo App</v-app-bar-title>
      
      <!-- Teleport zone "slon-menu-toolbar" -->
      <div id="slon-menu-toolbar" class="w-100 fill-height"></div>

      <v-btn :to="{ name: 'main' }">Main</v-btn>
      <v-btn :to="{ name: 'shared' }">Shared</v-btn>
      <template v-slot:append>
        <v-btn-icon class="mr-2" icon="mdi-theme-light-dark" flat @click="toggleTheme" />
      </template>
    </v-app-bar>
    <v-main>
      <router-view />
      <SSnackbarQueue v-model="messages" />
      <AudioPlayer ref="audio-player" />
      <ConfirmDialog ref="confirm-dialog" />
    </v-main>
  </v-app>
</template>
