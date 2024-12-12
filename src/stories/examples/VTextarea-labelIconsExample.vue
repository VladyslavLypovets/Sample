<script setup>
import { useTemplateRef, ref } from 'vue'
import { useElementHover } from '@vueuse/core'
import { useDisplay } from 'vuetify'

const model = defineModel()
const field = useTemplateRef('field')
const isHovered = useElementHover(field)
const isActive = ref(false)
const { mobile } = useDisplay()

const menu = ref(false)
function showMenu() {
  menu.value = true
  console.log('testClick')
}

function clear() {
  model.value = null
}

function onFocus() {
  isActive.value = true
}

function onBlur() {
  isActive.value = false
}
</script>

<template>
  <v-textarea
    ref="field"
    v-model="model"
    label="Лейбл"
    hint="Текст підказки"
    max-width="40ch"
    rows="7"
    maxlength="1000"
    counter
    type="text"
    inputmode="text"
    autocapitalize="off"
    autocomplete="off"
    autocorrect="off"
    spellcheck="false"
    @focus="onFocus"
    @blur="onBlur"
  >
    <template v-slot:label>
      <span>
        Лейбл
        <v-icon class="cursor-pointer" size="16" icon="mdi-numeric-1-circle-outline"></v-icon>
        <v-icon
          color="warning"
          class="opacity-100 cursor-pointer"
          size="16"
          icon="mdi-numeric-2-circle-outline"
        ></v-icon>
        <v-icon
          v-show="isHovered || isActive || mobile"
          size="16"
          icon="mdi-numeric-3-circle-outline"
          @click.stop="showMenu"
        ></v-icon>
        <v-icon
          color="primary"
          v-show="isHovered || isActive || mobile"
          class="opacity-100 cursor-pointer"
          size="16"
          icon="mdi-numeric-4-circle-outline"
        ></v-icon>
        <v-icon
          color="success"
          v-show="isHovered || isActive || mobile"
          class="opacity-100 cursor-pointer"
          size="16"
          icon="mdi-numeric-5-circle-outline"
        ></v-icon>
      </span>
    </template>
  </v-textarea>

  <v-menu v-model="menu" location="end" transition="fade-transition">
    <v-list class="text-uppercase s-list cursor-pointer" max-height="384" width="140">
      <v-list-item>
        <template #prepend>
          <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
        </template>
        Тайтл 1
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
        </template>
        Тайтл 2
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-icon size="32"> mdi-numeric-3-box-outline </v-icon>
        </template>
        Тайтл 3
      </v-list-item>
      <v-list-item>
        <template #prepend>
          <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-4-box-outline </v-icon>
        </template>
        Тайтл 4
      </v-list-item>
    </v-list>
  </v-menu>
</template>
