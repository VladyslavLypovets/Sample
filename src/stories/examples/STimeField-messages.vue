<script setup>

import STimeField from 'shared/STimeField'
import {computed, ref} from 'vue'

const model = ref()
const message = computed(() => {
  if(!model.value) {
    return {}
  }
  const hour = +model.value.split(':')[0]
  if (hour < 8) {
    return {
      text: 'рано',
      color: 'grey-darken-1',
    }
  }
  if (hour >= 12 && hour < 14) {
    return {
      text: 'перерва',
      color: 'warning',
    }
  }
  if (hour >= 19) {
    return {
      text: 'пізно',
      color: 'error',
    }
  }
  return {}
})

</script>

<template>

  <s-time-field v-model="model">
    <template #details>
      <div class="position-absolute">
        <div class="s-messages-custom">
          <span :class="'text-' + message.color">{{ message.text }}</span>
        </div>
      </div>
    </template>
  </s-time-field>
  
</template>