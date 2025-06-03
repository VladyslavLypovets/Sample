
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
</script>

<template>
     <v-card
        v-scroll-on-focus="{
            mobile: mobile,
            scrollContainerSelector: '#scroll-container1'
        }"
        maxHeight="500px"
        class="overflow-y-auto"
        id="scroll-container1">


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
            label="Текстерія"
            max-width="24ch" 
            maxlength="100"
        >
        </v-textarea>

        <v-container height="200"/>
        <v-text-field
            label="Текст філд 2"
            max-width="24ch" 
            maxlength="100"
            clearable
        >
        </v-text-field>

        <v-container height="200"/>
        <v-textarea
            label="Текстерія 2"
            max-width="24ch" 
            maxlength="100"
        >
        </v-textarea>
        <v-container height="400"/>
    </v-card>
</template>
