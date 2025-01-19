<script setup>
import { ref, computed, watch } from 'vue'
import { useDisplay } from 'vuetify'
import STimePicker from './STimePicker.vue'

const time = defineModel()
defineProps({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  },
  allowedHours: Function,
  allowedMinutes: Function,
  min: String,
  max: String,
  disabled: {
    type: Boolean,
    default: false
  },
  messages: {
    type: Boolean,
    default: false
  }
})

const { mobile } = useDisplay()

watch(
  time,
  (value) => {
    if (value instanceof Date) {
      let hours = value.getHours()
      hours < 10 ? (hours = `0${hours}`) : hours

      let minutes = value.getMinutes()
      minutes < 10 ? (minutes = `0${minutes}`) : minutes

      time.value = `${hours}:${minutes}`
    }

    if (!value) return

    if (value?.length != 5) {
      console.error(
        'STimeField передане вхідне значення v-model має бути типу Date або строка формату "23:00"'
      )
      time.value = ''
    }
  },
  { immediate: true }
)

const isActive = ref(false)
function setActive(state) {
  if (!mobile.value) {
    isActive.value = state
  }
}

const isHovered = ref(false)
function setHover(state) {
  isHovered.value = state
}

function clearField() {
  if (time.value) {
    time.value = null
  }
}

function activator(activatorFn) {
  activatorFn()
}

const shouldShowCloseIcon = computed(() => {
  if (mobile.value || isActive.value || isHovered.value) {
    return 'mdi-close'
  }

  return ''
})

const message = computed(() => {
  if(!time.value) {
    return {}
  }
  const hour = +time.value.split(':')[0]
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
})

</script>

<template>
  <s-time-picker
    v-model="time"
    :max="max"
    :min="min"
    :allowedHours="allowedHours"
    :allowedMinutes="allowedMinutes"
  >
    <template #activator="{ props: { onClick: activatorFn } }">
      <v-text-field class="s-time-field" v-model="time" label="Час" width="8.2ch" :disabled="disabled" readonly
        @click="activator(activatorFn)" @focus="setActive(true)" @blur="setActive(false)" @mouseenter="setHover(true)"
        @mouseleave="setHover(false)">
        <template #append-inner>
          <v-icon v-if="time != null" @click.stop="clearField" :icon="shouldShowCloseIcon" />
          <v-icon v-else>mdi-clock-outline</v-icon>
        </template>
        <template #details v-if="messages && time">
          <span :class="`text-${message.color}`">{{ message.text }}</span>
        </template>
      </v-text-field>
    </template>
  </s-time-picker>
</template>

<style lang="scss">
.s-time-field {
  .v-field__input {
    padding-inline: unset;
  }
}
</style>