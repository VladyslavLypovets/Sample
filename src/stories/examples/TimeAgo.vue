<script setup>
import { timeAgo } from 'shared/timeAgo'
</script>
<template>
    <span>{{ timeAgo(new Date() - 6 * 60 * 60 * 1000) }}</span>
</template>