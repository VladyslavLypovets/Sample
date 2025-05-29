
<script>
// change this import to -> import scrollOnFocus from 'shared/scrollOnFocus'
// can be declared global
import scrollOnFocus from '@/directives/scrollOnFocus'
export default {
  directives: {
    scrollOnFocus
  }
};
</script>

<script setup>
import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()
const items = [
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
]
</script>

<template>
     <v-card
        v-scroll-on-focus="{
            mobile: mobile,
            scrollContainerSelector: '#scroll-container'
        }"
        maxHeight="500px"
        class="overflow-y-auto"
        id="scroll-container">
          <v-container height="200"/>
          <v-text-field
              label="Текст філд"
              max-width="24ch" 
              maxlength="100"
              clearable
          >
          </v-text-field>
          <v-container height="200"/>
          <v-textarea
              label="Текстарія"
              hint="Текст підказки"
              max-width="40ch"
              rows="7"
              maxlength="1000"
          >
          </v-textarea>
          <v-container height="200"/>
          <v-combobox label="Комбобокс" hint="Текст підказки" :items="items"></v-combobox>
          <v-container height="700"/>
    </v-card>
</template>
