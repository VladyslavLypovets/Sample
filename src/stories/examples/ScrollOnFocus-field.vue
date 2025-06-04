
<script>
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
        maxHeight="500px"
        class="overflow-y-auto"
        id="scroll-container">
          <v-container height="300"/>
          <v-text-field
              label="Текст філд"
              max-width="24ch" 
              maxlength="100"
              clearable
              v-scroll-on-focus="{
                  mobile: mobile,
                  scrollContainerSelector: '#scroll-container'
              }"
          >
          </v-text-field>
          <v-container height="500"/>
    </v-card>
</template>
