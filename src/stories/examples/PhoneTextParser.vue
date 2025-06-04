<script setup>

import { ref } from 'vue'

const text = ref('Lorem ipsum dolor 380776548234, sit amet consectetur 0667643123 adipisicing elit. Itaque eos ab +38(066)32-32-132 vitae dolorem. Aperiam autem eaque facere, ab rerum doloribus.')

</script>

<template>

    <PhoneTextParser :text="text"></PhoneTextParser>
    
</template>