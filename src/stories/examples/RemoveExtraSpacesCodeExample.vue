<script setup>
import { removeExtraSpaces } from 'shared/cleanText'
import { ref } from 'vue'

const text = ref(`          Lorem   ipsum dolor            sit amet,        consectetur  adipiscing    elit, sed     do eiusmod tempor      `)

function btnClickHandle() {
    text.value = removeExtraSpaces(text.value)
}

</script>


<template>

<div class="d-flex align-center">
    <s-btn icon="mdi-vacuum" class="mr-4" @click="btnClickHandle"></s-btn>
    <v-textarea
        v-model="text"
    >
    </v-textarea>
</div>

</template>
