<script setup>

import STimeField from 'shared/STimeField'

function allowedHours(hour) {
    const allowed = [3, 5, 9, 17, 18, 19, 20, 21, 22, 23];
    return allowed.includes(hour)
    }

function allowedMinutes(minutes) {
    const allowed = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
    return allowed.includes(minutes)
    }
    return { args, allowedMinutes, allowedHours }

</script>

<template>

  <s-time-field min="09:00" max="22:30" :allowedHours="allowedHours" :allowedMinutes="allowedMinutes"></s-time-field>

</template>