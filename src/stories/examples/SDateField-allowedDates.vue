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
    :disabledDates="['2025-06-09', '2025-06-10']"
    :allowedDates="['2024-12-16', '2024-12-17' , '2024-12-18', '2024-12-19', '2024-12-20', '2024-12-21', '2024-12-22', '2024-12-23', '2025-06-09', '2025-06-10', '2025-06-11', '2025-06-12', '2025-06-13', '2025-06-14', '2025-06-15']"
  ></s-date-field>

</template>