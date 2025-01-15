<script setup>
const hour = 60 * 60 * 1000
</script>

//змініть на потрібну вам довготу та ширину
<template>
    <v-container fluid>
        <weather
            mode="block"
            :latitude="49.842957"
            :longitude="24.031111"
            :refreshRate="hour * 2"
            :hotThreshold="25"
            :coldThreshold="-10"
            :precipitationThreshold="80"
            :defaultTextColorClass="'text-green-lighten-1'"
        />
    </v-container>
</template>