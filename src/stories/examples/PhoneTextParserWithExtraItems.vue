<script setup>

import { ref } from 'vue'

const text = ref('Lorem ipsum dolor 380776548234, sit amet consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. Aperiam autem eaque facere, ab rerum doloribus.')

</script>

<template>

    <phone-text-parser :text="text">
        <template #phone-top-items-mobile="{props: {phone} }">
            <v-list-item @click="searchStory(phone)">
                <template v-slot:prepend>
                    <v-icon size="32" icon="mdi-magnify"></v-icon>
                </template>
                <v-list-item-title> ШУКАТИ ІСТОРІЮ </v-list-item-title>
            </v-list-item>
        </template>
        <template #phone-top-items="{props: {phone} }">
            <v-list-item @click="searchStory(phone)">
                <template v-slot:prepend>
                    <v-icon size="32" icon="mdi-magnify"></v-icon>
                </template>
                <v-list-item-title> ШУКАТИ ІСТОРІЮ </v-list-item-title>
            </v-list-item>
        </template>
    </phone-text-parser>
    
</template>