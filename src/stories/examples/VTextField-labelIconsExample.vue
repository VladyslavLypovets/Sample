<script setup>

import { useTemplateRef, ref } from "vue"
import { useElementHover } from '@vueuse/core'
import { useDisplay } from 'vuetify'

const model = defineModel()
const field=useTemplateRef("field")
const isHovered = useElementHover(field)
const isActive = ref(false)
const labelMenu = ref(false)
const backIconMenu = ref(false)
const { mobile } = useDisplay()

const menu = ref({
  state: false,
  x: 0,
  y: 0,
})

function showMenu(event) {
  menu.value = {
    state: true,
    x: event.clientX,
    y: event.clientY
  }
}

function clear() {
  model.value=null
}

function onFocus() {
  isActive.value = true
}

function onBlur() {
  isActive.value = false
}

</script>

<template>
  
  <v-text-field
    id="uniqIdHere"
    ref="field"
    v-model="model"
    label="Лейбл"
    hint="Текст підказки"
    max-width="36ch"
    maxlength="100"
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
            <v-icon size="16" icon="mdi-numeric-1-circle-outline"></v-icon>
            <v-icon color="warning" size="16" icon="mdi-numeric-2-circle-outline"></v-icon>
            <v-icon v-show="isHovered || isActive || mobile" id="show-label-menu" size="16" icon="mdi-numeric-3-circle-outline" @click.stop="showMenu"></v-icon>
            <v-icon color="primary" v-show="isHovered || isActive || mobile" size="16" icon="mdi-numeric-4-circle-outline"></v-icon>
            <v-icon color="success" v-show="isHovered || isActive || mobile" size="16" icon="mdi-numeric-5-circle-outline"></v-icon>
        </span>
    </template>

    <template #prepend-inner>
      <v-icon @click=""> mdi-help-box </v-icon>
    </template>

    <template #append-inner>
      <v-icon v-show="model && (isHovered || isActive || mobile) " @click="clear">mdi-close</v-icon>
      <v-fade-transition hide-on-leave>
      <v-icon v-show="!model && (isHovered || mobile || backIconMenu)" id="show-append-icon-menu" class="cursor-pointer">mdi-dots-vertical</v-icon>
      </v-fade-transition>
    </template>
  </v-text-field>

  <v-menu activator="#show-append-icon-menu" location="end" v-model="backIconMenu" transition="fade-transition">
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

<v-menu v-model="menu.state" :target="[menu.x, menu.y]" transition="fade-transition">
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

