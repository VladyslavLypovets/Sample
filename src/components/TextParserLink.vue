<script setup>
import { inject, ref } from 'vue'
import {useDisplay} from 'vuetify'
import SBottomMenu from './SBottomMenu.vue'

const props = defineProps({
  text: {
    type: String,
    default: ''
  },
  id: {
    type: String,
    default: ''
  },
  stopPropagation: {
    type: Boolean,
    default: false
  }
})

const {mobile} = useDisplay()
const menu = ref(false)
const notify = inject('notify')

function share(e, text) {
  if (props.stopPropagation) {
    e.stopPropagation()
  }
  const url = text.startsWith('http') ? text : `https://${text}`
  if (navigator.share) {
    navigator.share({
      url
    })
    .then(() => console.log('Успіх'))
    .catch((err) => console.error(err));
  } else {
    alert('Поділитися неможливо: браузер не підтримує Web Share API');
  }
  menu.value = false
}
function copy(e, text) {
  if (props.stopPropagation) {
    e.stopPropagation()
  }
  const message = "url скопійовано до буферу обміну"
  navigator.clipboard.writeText(text).then(() => {
    notify({
        text: message,
        color: 'primary',
        timeout: 1500,
        lowercase: true,
        width: 300
    })
    menu.value = false
  })
}

function open(e, text) {
  if (props.stopPropagation) {
    e.stopPropagation()
  }
  const url = text.startsWith('http') ? text : `https://${text}`
  try {
    window.open(url, '_blank')
  } catch {}
  menu.value = false
}

function openMenu(e) {
  if (props.stopPropagation) {
    e.stopPropagation()
  }
  menu.value = true
}
</script>
<template>
    <template v-if="mobile">
        <span v-html="text" class="cursor-pointer" @click="openMenu"></span>
        <s-bottom-menu v-model="menu">
            <v-list class="text-uppercase s-list cursor-pointer">
            <v-list-item @click="open($event, text)">
                <template #prepend>
                <v-icon> mdi-open-in-new </v-icon>
                </template>
                ВІДКРИТИ
            </v-list-item>
            <v-list-item @click="share($event, text)">
                <template #prepend>
                <v-icon> mdi-share-variant-outline </v-icon>
                </template>
                ПОШИРИТИ
            </v-list-item>
            <v-list-item @click="copy($event, text)">
                <template #prepend>
                <v-icon> mdi-content-copy </v-icon>
                </template>
                СКОПІЮВАТИ
            </v-list-item>
            </v-list>
        </s-bottom-menu>
    </template>
    <template v-else>
        <span v-html="text" :id="id"></span>
        <v-menu :activator="'#' + id" v-model="menu">
            <v-list class="text-uppercase s-list cursor-pointer" max-height="384" width="180">
            <v-list-item @click="open($event, text)">
                <template #prepend>
                <v-icon> mdi-open-in-new </v-icon>
                </template>
                ВІДКРИТИ
            </v-list-item>
            <v-list-item @click="share($event, text)">
                <template #prepend>
                <v-icon> mdi-share-variant-outline </v-icon>
                </template>
                ПОШИРИТИ
            </v-list-item>
            <v-list-item @click="copy($event, text)">
                <template #prepend>
                <v-icon> mdi-content-copy </v-icon>
                </template>
                СКОПІЮВАТИ
            </v-list-item>
            </v-list>
        </v-menu>
    </template>
</template>