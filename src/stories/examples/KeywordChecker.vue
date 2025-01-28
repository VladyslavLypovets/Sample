<script setup>
import { keywordChecker } from 'shared/keywordChecker'

// приклад тексту в якому здійснюється пошук
const text = ref('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc ut scelerisque elit. Nulla nec gravida leo. Quisque eget auctor ex, ac blandit augue. Donec vulputate tortor id ligula luctus, at laoreet lorem lacinia. Ut ullamcorper scelerisque sapien, vel convallis erat.')

// приклад ключових слів, які функція буде шукати у тексті
const ipsumKeywords = ["lorem", "search", "keyword", "text", "array", "function", "global", "input", "value", "check"];
const consecteturKeywords = ["check33", "search", "keyword", "text", "array", "function", "global", "input", "consectetur", "check"];
const blablaKeywords = ["blabla", "search", "keyword", "text", "array", "function", "global", "input", "value", "check"];

</script>

<template>

    <p>{{ text }}</p>
    <p>
        Has Ipsum: 
        <span :class="keywordChecker(text, ipsumKeywords) ? 'text-green' : 'text-red'">
            {{ keywordChecker(text, ipsumKeywords) }}
        </span>
    </p>
    <p>
        Has Consectetur: 
        <span :class="keywordChecker(text, consecteturKeywords) ? 'text-green' : 'text-red'">
            {{ keywordChecker(text, consecteturKeywords) }}
        </span>
    </p>
    <p>
        Has Blabla: 
        <span :class="keywordChecker(text, blablaKeywords) ? 'text-green' : 'text-red'">
            {{ keywordChecker(text, blablaKeywords) }}
        </span>
    </p>
    
</template>