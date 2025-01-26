<script setup>

import { ref } from 'vue'

const items = ref([
  'Морква',
  'Картопля',
  'Огірок',
  'Помідор',
  "Кабачок",
  'Цибуля',
  'Перець',
  'Баклажан',
  'Буряк',
  'Капуста',
  'Яблуко',
  'Банан',
  'Апельсин',
  'Груша',
  'Виноград',
  'Лимон',
  'Ківі',
  'Ананас',
  'Полуниця',
  'Манго',
  'Шоколад',
  'Зефір',
  'Торт',
  'Льодяник',
  'Печиво',
  'Маршмеллоу',
  'Вафлі',
  'Карамель',
  'Пастила',
  'Пряник',
  'Креветки',
  'Мідії',
  'Кальмари'
])

</script>

<template>

  <v-combobox label="Лейбл" hint="Текст підказки" max-width="24ch" clearable :items="items">
    <template #append>
      <v-icon id="show-menu" class="cursor-pointer">mdi-help-box</v-icon>
    </template>
  </v-combobox>

  <!-- однорівневе меню -->
  <v-menu activator="#show-menu" location="end">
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
