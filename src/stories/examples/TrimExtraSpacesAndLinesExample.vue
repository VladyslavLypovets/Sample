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
    <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
    <v-textarea
        v-model="text"
        rows="10"
    >
    </v-textarea>
</div>

</template>
