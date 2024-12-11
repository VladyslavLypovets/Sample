<script setup>
import SDateField from 'shared/SDateField'
</script>

<template>

  <s-date-field
  :quick-dates="[
    'day-before-yesterday',
    'yesterday',
    'today',
    'tomorrow',
    'day-after-tomorrow',
    'day-after-after-tomorrow',
    'in-week',
    'in-two-weeks',
    'in-three-weeks',
    'in-month',
    'in-two-months',
    'in-year',
    'today-and-tomorrow',
    'yesterday-and-today',
    'yesterday-to-tomorrow',
    'next-two-days',
    'next-week',
    'next-two-weeks',
    'next-thirty-days',
    'last-two-days',
    'last-week',
    'last-two-weeks',
    'last-month',
    'last-two-months',
    'last-three-months',
    'last-six-months',
    'last-year',
    'previous-two-days',
    'previous-week',
    'previous-two-weeks',
    'previous-month',
    'previous-two-months',
    'previous-three-months',
    'previous-six-months',
    'previous-year'
  ]"></s-date-field>

</template>