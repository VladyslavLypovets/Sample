<script setup>
import PhoneContextMenu from './PhoneContextMenu.vue'
import { computed } from 'vue'

const props = defineProps({
    text: {
        type: String,
        default: ''
    }
})

const textParts = computed(() => {
    // Регулярний вираз для пошуку телефонних номерів
    const regex = /\+?(\d[\d\s\-\(\)]{8,}\d)/g; 
    return props.text.split(regex).map(part => ({
            text: part.trim(),
            isPhone: regex.test(part)
        }));
})
</script>

<template>
    <span v-for="(part, index) in textParts" :key="index">
        <phone-context-menu :phone="part.text" v-if="part.isPhone">
            <template #activator="{ props }">
                <span v-bind="props">
                    {{ ' ' + part.text }}
                </span>
            </template>
        </phone-context-menu>

        <template v-else>{{ ' ' + part.text }}</template>
    </span>
</template>