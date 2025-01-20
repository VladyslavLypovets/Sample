<script setup>
import SDateField from 'shared/SDateField'
import {computed, ref} from 'vue'
import { parse, isToday, isYesterday, isTomorrow } from 'date-fns'

const model = ref()
const message = computed(() => {
  if(!model.value){
    return {
      text: '',
      color: ''
    }
  }
  const date = parse(model.value, 'dd.MM.yyyy', new Date())
  if (isToday(date)) {
    return {
      text: '',
      color: ''
    }
  }
  if (isTomorrow(date)) {
    return {
      text: 'завтра',
      color: 'grey-darken-1'
    }
  }
  if (isYesterday(date)) {
    return {
      text: 'вчора',
      color: 'primary'
    }
  }
  return {
    text: getWeekdayName(date, 'long'),
    color: 'warning'
  }
})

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
    :messages="true"
  >
    <template #details>
      <div class="position-absolute">
        <div class="s-messages-custom">
          <span :class="'text-' + message.color">{{ message.text }}</span>
        </div>
      </div>
    </template>
  </s-date-field>

</template>