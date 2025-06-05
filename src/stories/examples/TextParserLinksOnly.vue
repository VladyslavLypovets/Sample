<script setup>

import { ref } from 'vue'

const text = ref('Lorem ipsum dolor +380776548234 google.com sit amet https://www.google.com?test=qqqq consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. https://www.google.com/maps?q=50.41289,30.64469 Aperiam autem eaque facere, https://slonbeton.com.ua/?test=test%20word%20with%20split ab rerum doloribus.')

</script>

<template>

    <text-parser :text="text" :phones="false"></text-parser>
    
</template>