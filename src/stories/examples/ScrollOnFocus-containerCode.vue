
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
        v-scroll-on-focus="{
            mobile: mobile,
            scrollContainerSelector: '#scroll-container'
        }"
        id="scroll-container">
        
          <v-text-field
              label="Текст філд"
              max-width="24ch" 
              maxlength="100"
              clearable
          >
          </v-text-field>

          <v-textarea
              label="Текстерія"
              max-width="24ch" 
              maxlength="100"
          >
          </v-textarea>

          <v-text-field
              label="Текст філд 2"
              max-width="24ch" 
              maxlength="100"
              clearable
          >
          </v-text-field>

          <v-textarea
              label="Текстерія 2"
              max-width="24ch" 
              maxlength="100"
          >
          </v-textarea>
    </v-card>
</template>
