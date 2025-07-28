<script setup>
import {ref} from 'vue'

const phone = ref('+380985777777')
</script>
<template>
    <phone-context-menu :phone="phone">
        <template #activator="{ props }">
            <v-icon v-bind="props">mdi-phone</v-icon>
        </template>
        <template #top-items="{props: {phone} }">
            <v-list-item>
            <template v-slot:prepend>
                <v-icon size="32" icon="mdi-numeric-1-box-outline"></v-icon>
            </template>
            <v-list-item-title> Тайтл 1 {{phone}} </v-list-item-title>
            </v-list-item>
        </template>
        <template #top-items-mobile="{props: {phone} }">
            <v-list-item>
            <template v-slot:prepend>
                <v-icon size="32" icon="mdi-numeric-1-box-outline"></v-icon>
            </template>
            <v-list-item-title> Тайтл 1 {{phone}} </v-list-item-title>
            </v-list-item>
        </template>
        <template #bottom-items="{props: {phone} }">
            <v-list-item>
            <template v-slot:prepend>
                <v-icon size="32" icon="mdi-numeric-2-box-outline"></v-icon>
            </template>
            <v-list-item-title> Тайтл 2 {{phone}} </v-list-item-title>
            </v-list-item>
        </template>
        <template #bottom-items-mobile="{props: {phone} }">
            <v-list-item>
            <template v-slot:prepend>
                <v-icon size="32" icon="mdi-numeric-2-box-outline"></v-icon>
            </template>
            <v-list-item-title> Тайтл 2 {{phone}} </v-list-item-title>
            </v-list-item>
        </template>
    </phone-context-menu>
</template>