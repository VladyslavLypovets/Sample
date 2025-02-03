<script setup>

import {ref} from 'vue'

const sBtnListModel = ref({icon: 'mdi-numeric-1-box-outline'})

</script>

<template>

    <s-btn-list 
        v-model="sBtnListModel"
        :hide-selected="false"
        :items="
            [
                {
                    icon: 'mdi-numeric-1-box-outline',
                    text: 'Текст 1'
                },
                {
                    icon: 'mdi-numeric-2-box-outline',
                    color: 'primary',
                    text: 'Текст 2'
                },
                {
                    icon: 'mdi-numeric-3-box-outline',
                    color: 'success',
                    text: 'Текст 3'
                },
                {
                    icon: 'mdi-numeric-4-box-outline',
                    color: 'warning',
                    text: 'Текст 4'
                },
                {
                    icon: 'mdi-numeric-5-box-outline',
                    color: 'error',
                    text: 'Текст 5'
                },
            ]
        "
    />
    
</template>
