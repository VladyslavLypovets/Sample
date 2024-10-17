<script setup>
import { ref } from 'vue'

const items = ref(['Київ', 'Одеса', 'Дніпро', 'Харків', "Кам'янець-Подільський", 'Херсон'])
</script>

<template>
  <div class="d-flex flex-column">
    <v-select class="ma-2" label="Селект" :items="items" max-width="25ch"></v-select>
    <v-select class="ma-2" label="Лише читання" :items="items" max-width="25ch" readonly></v-select>
    <v-select class="ma-2" label="Неактивне" :items="items" max-width="25ch" disabled></v-select>
    <v-select
      class="ma-2"
      label="Підказка"
      :items="items"
      max-width="25ch"
      hint="Оберіть місто"
    ></v-select>
    <v-select
      class="ma-2"
      label="Постійна підказка"
      :items="items"
      max-width="25ch"
      hint="Оберіть місто"
      persistent-hint
    ></v-select>
    <v-select
      class="ma-2"
      label="Іконка зовні"
      :items="items"
      max-width="25ch"
      prepend-icon="mdi-text-box-plus"
    ></v-select>
    <v-select
      class="ma-2"
      label="Іконка всередині"
      :items="items"
      max-width="25ch"
      prepend-inner-icon="mdi-text-box-plus"
    ></v-select>
    <v-select
      class="ma-2"
      label="Іконка всередині"
      :items="items"
      max-width="25ch"
      append-inner-icon="mdi-text-box-plus"
    ></v-select>
    <v-select
      class="ma-2"
      label="Іконка зовні"
      :items="items"
      max-width="25ch"
      append-icon="mdi-text-box-plus"
    ></v-select>
  </div>
</template>
