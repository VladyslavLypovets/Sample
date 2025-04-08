<script setup>
import { cleanText } from 'shared/cleanText'
import { ref } from 'vue'

const text = ref(`
Lorem ipsum dolor sit amet,    

   Lorem ipsum dolor sit amet,     
    
Lorem ipsum dolor sit amet,
    
    


    `)

function btnClickHandle() {
    text.value = cleanText(text.value)
}

</script>


<template>

<div class="d-flex align-center">
    <v-btn icon="mdi-vacuum" variant="plain" class="mr-4" @click="btnClickHandle"></v-btn>
    <v-textarea
        v-model="text"
        rows="10"
    >
    </v-textarea>
</div>

</template>
