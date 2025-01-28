<script setup>
import { callDuration } from 'shared/callDuration'
</script>
<template>
    <VRow>
        <VCol
            sm="2"
        >
            <span class="opacity-60">45000мск</span>
        </VCol>
        <VCol
            sm="4"
        >
            <span>{{callDuration(45000)}}</span>
        </VCol>
    </VRow>
</template>