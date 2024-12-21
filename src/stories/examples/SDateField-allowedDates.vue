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
    ]"
    min="2023-01-01"
    max="2026-03-20"
    :allowedDates="['2024-12-19', '2024-12-20', '2024-12-21', '2024-12-22', '2024-12-23']"
  ></s-date-field>

</template>