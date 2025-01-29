<script setup>

import { keywordChecker } from 'shared/keywordChecker'

// приклад тексту в якому здійснюється пошук
const text = ref('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ut scelerisque elit. Nulla nec gravida leo. Quisque eget auctor ex, ac blandit augue. Donec vulputate tortor id ligula luctus, at laoreet lorem lacinia. Ut ullamcorper scelerisque sapien, vel convallis erat.')

// приклад ключових слів, які функція буде шукати у тексті
const keywords = ["lorem", "search", "keyword", "text", "array", "function", "global", "input", "value", "check"];

</script>

<template>

<span>{{ keywordChecker(text, keywords) }}</span>
    
</template>