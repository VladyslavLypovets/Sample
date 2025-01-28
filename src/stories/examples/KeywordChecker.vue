<script setup>

import { keywordChecker } from '@/utils/keywordChecker'

// приклад тексту в якому здійснюється пошук
const text = ref('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ut scelerisque elit. Nulla nec gravida leo. Quisque eget auctor ex, ac blandit augue. Donec vulputate tortor id ligula luctus, at laoreet lorem lacinia. Ut ullamcorper scelerisque sapien, vel convallis erat.')

// приклад ключових слів, які функція буде шукати у тексті
const ipsumKeywords = ["lorem", "search", "keyword", "text", "array", "function", "global", "input", "value", "check"];
const consecteturKeywords = ["check33", "search", "keyword", "text", "array", "function", "global", "input", "consectetur", "check"];
const blablaKeywords = ["blabla", "search", "keyword", "text", "array", "function", "global", "input", "value", "check"];

// приклад використання функції keywordChecker
const hasIpsum = keywordChecker(text, ipsumKeywords)
const hasConsectetur = keywordChecker(text, consecteturKeywords)
const hasBlabla = keywordChecker(text, blablaKeywords)

</script>

<template>

    <p>{{ text }}</p>
    <p>
        Has Ipsum:
        <span :class="hasIpsum ? 'text-green' : 'text-red'">
            {{ hasIpsum }}
        </span>
    </p>
    <p>
        Has Consectetur:
        <span :class="hasConsectetur ? 'text-green' : 'text-red'">
            {{ hasConsectetur }}
        </span>
    </p>
    <p>
        Has Blabla:
        <span :class="hasBlabla ? 'text-green' : 'text-red'">
            {{ hasBlabla }}
        </span>
    </p>
    
</template>