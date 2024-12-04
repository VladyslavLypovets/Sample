<script setup>
import { ref, watch, computed } from 'vue'
import { useDisplay } from 'vuetify'
import SForm from './SForm.vue'
import { VBtn } from 'vuetify/lib/components/index.mjs'

const model = defineModel()
defineProps({
  allowedHours: [Function, Array],
  allowedMinutes: [Function, Array]
})

const { mobile } = useDisplay()

const selectDialog = ref(false)
watch(selectDialog, (value) => {
  if (value && !model.value) {
    let currentDate = new Date()
    inputHour.value = currentDate.getHours() + 1 < 23 ? currentDate.getHours() + 1 : 0
    inputMinute.value = 0
    return
  } else if (model.value instanceof Date) {
    inputHour.value = model.value.getHours()
    inputMinute.value = model.value.getMinutes()
    return
  }

  if (model.value?.length != 5) {
    console.error(
      'STimePicker передане вхідне значення v-model має бути типу Date або строка формату "23:00"'
    )
    inputHour.value = ''
    inputMinute.value = ''
    return
  }

  let time = model.value.split(':')
  inputHour.value = parseInt(time[0])
  inputMinute.value = parseInt(time[1])
})

const inputHour = ref()
const hour = computed(() => {
  return inputHour.value < 10 ? `0${inputHour.value}` : inputHour.value
})

const inputMinute = ref()
const minute = computed(() => {
  return inputMinute.value < 10 ? `0${inputMinute.value}` : inputMinute.value
})

// Operation
function incrementHour() {
  if (inputHour.value == 23) {
    inputHour.value = 0
    return
  }

  inputHour.value++
}

function decrementHour() {
  if (inputHour.value == 0) {
    inputHour.value = 23
    return
  }

  inputHour.value--
}

function incrementMinute() {
  if (inputMinute.value == 59) {
    inputMinute.value = 0
    return
  }

  inputMinute.value++
}

function decrementMinute() {
  if (inputMinute.value == 0) {
    inputMinute.value = 59
    return
  }

  inputMinute.value--
}

// Режим вибору годин
const hoursMode = ref(false)
function changeHours(hour) {
  inputHour.value = hour
  hoursMode.value = false
}

const minutesMode = ref(false)
function changeMinutes(minutes) {
  inputMinute.value = minutes
  minutesMode.value = false
}

// Output
function genValue() {
  if (inputHour.value != null && inputMinute.value != null) {
    return `${outputFormat(inputHour.value)}:${outputFormat(inputMinute.value)}`
  }
  return null
}

function outputFormat(digit) {
  return digit < 10 ? `0${digit}` : digit
}

function updateModelValue() {
  model.value = genValue()
}
</script>

<template>
  <s-form
    v-model="selectDialog"
    variant="time"
    :width="!mobile ? 320 : 'w-100'"
    height="320"
    min-height="320"
    title-off
    @submit="updateModelValue()"
  >
    <div
      class="s-time-picker"
      :class="{
        'w-100 d-flex flex-column justify-end': mobile
      }"
    >
      <div
        class="d-flex justify-center align-center"
        :class="{
          'h-100': !mobile,
          'mobile-wrap': mobile
        }"
        :style="mobile ? 'padding-top: 192px' : ''"
      >
        <div class="d-flex flex-column">
          <s-btn class="opacity-60" icon="mdi-chevron-up" width="100" @click="incrementHour" />
          <s-btn class="my-2 opacity-60" width="100" height="64" style="font-size: 36px" @click="hoursMode = true">{{
            hour
          }}</s-btn>
          <s-btn class="opacity-60" icon="mdi-chevron-down" width="100" @click="decrementHour" />
        </div>
        <div class="mx-2 text-h5">:</div>
        <div class="d-flex flex-column">
          <s-btn class="opacity-60" icon="mdi-chevron-up" width="100" @click="incrementMinute" />
          <s-btn class="my-2 opacity-60" width="100" height="64" style="font-size: 36px" @click="minutesMode = true">{{
            minute
          }}</s-btn>
          <s-btn class="opacity-60" icon="mdi-chevron-down" width="100" @click="decrementMinute" />
        </div>
      </div>
    </div>
  </s-form>
  <s-form
    v-if="hoursMode"
    v-model="hoursMode"
    variant="close"
    :width="!mobile ? 320 : 'w-100'"
    height="372"
    min-height="372"
    title-off
  >
    <div class="h-100 d-flex align-end">
      <div
        class="w-100 d-flex flex-wrap justify-space-between flex-grow-0"
        :class="{
          'pb-5': mobile,
          'h-100': !mobile
        }"
      >
        <s-btn width="33%" @click="changeHours(0)">00</s-btn>
        <s-btn v-for="hour in 23" width="33%" @click="changeHours(hour)">{{
          hour < 10 ? '0' + hour : hour
        }}</s-btn>
      </div>
    </div>
  </s-form>
  <s-form
    v-if="minutesMode"
    v-model="minutesMode"
    variant="close"
    :width="!mobile ? 320 : 'w-100'"
    height="320"
    min-height="320"
    title-off
  >
    <div class="h-100 d-flex align-end">
      <div
        class="w-100 d-flex flex-column justify-center align-center"
        :class="{
          'pb-5': mobile,
          'h-100': !mobile
        }"
      >
        <s-btn width="33%" @click="changeMinutes(0)">00</s-btn>
        <s-btn width="33%" @click="changeMinutes(15)">15</s-btn>
        <s-btn width="33%" @click="changeMinutes(30)">30</s-btn>
        <s-btn width="33%" @click="changeMinutes(45)">45</s-btn>
      </div>
    </div>
  </s-form>
  <slot name="activator" :props="{ onClick: () => (selectDialog = true) }" />
</template>

<style lang="scss" scoped>
.s-time-picker {
  height: 100%;

  .mobile-wrap {
    height: 100%;
    max-height: 464px;
  }
}
</style>
