<script setup>

import SDateField from 'shared/SDateField'

</script>

<template>

  ДОДАТИ ПРИКЛАД ВИКОРИСТАННЯ ALLOW DATES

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
    ]"
  ></s-date-field>

</template>