
<script>
import scrollOnFocus from 'shared/ScrollOnFocus'
export default {
  directives: {
    scrollOnFocus
  }
};
</script>

<script setup>
import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()
</script>

<template>
     <v-card
        id="scroll-container">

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

    </v-card>
</template>
