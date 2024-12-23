<script setup>
import { ref, watch, computed } from 'vue'
import { useDisplay } from 'vuetify'
import SForm from './SForm.vue'

const model = defineModel()
const props = defineProps({
  min: String,
  max: String,
  allowedHours: [Function],
  allowedMinutes: [Function]
})

const { mobile } = useDisplay()

const selectDialog = ref(false)
watch(selectDialog, (value) => {
  if (value && !model.value) {
    let currentDate = new Date()
    inputMinute.value = 0
    changeHours(currentDate.getHours() + 1 < 23 ? currentDate.getHours() + 1 : 0)
    return
  } else if (model.value instanceof Date) {
    inputMinute.value = model.value.getMinutes()
    changeHours(model.value.getHours())
    return
  }

  if (model.value?.length != 5) {
    console.error(
      'STimePicker передане вхідне значення v-model має бути типу Date або строка формату "23:00"'
    )
    inputMinute.value = ''
    changeHours('')
    return
  }

  let time = model.value.split(':')
  inputMinute.value = parseInt(time[1])
  changeHours(parseInt(time[0]))
})

const inputHour = ref()
const hour = computed(() => {
  return inputHour.value < 10 ? `0${inputHour.value}` : inputHour.value
})

const minHours = computed(() => {
  const min = props.min;
  return +(min ? min.split(':')[0] : 0)
})

const minMinute = computed(() => {
  const min = props.min;
  return +(min ? min.split(':')[1] : 0)
})

const maxHours = computed(() => {
  const max = props.max;
  return +(max ? max.split(':')[0] : 23)
})

const maxMinute = computed(() => {
  const max = props.max;
  return +(max ? max.split(':')[1] : 59)
})

const inputMinute = ref()
const minute = computed(() => {
  return inputMinute.value < 10 ? `0${inputMinute.value}` : inputMinute.value
})

function isHourAllowed(hour) {
  const allowedByAllowedHours = props.allowedHours ? props.allowedHours(hour) : true
  const allowedByMax = hour <= maxHours.value
  const allowedByMin = hour >= minHours.value

  return allowedByAllowedHours && allowedByMax && allowedByMin;
}

function isMinutesAllowed(minutes) {
  const allowedByAllowedMinutes = props.allowedMinutes ? props.allowedMinutes(minutes) : true
  const allowedByMax = inputHour.value === maxHours.value ? minutes <= maxMinute.value : true
  const allowedByMin = inputHour.value === minHours.value ? minutes >= minMinute.value : true

  return allowedByAllowedMinutes && allowedByMax && allowedByMin;
}

const hourBeforeEdit = ref(null);
const minutesBeforeEdit = ref(null);

function switchMinutesIfItNotAllowed() {
  if(!isMinutesAllowed(inputMinute.value)) {
    if(inputHour.value === maxHours.value) {
      decrementMinute()
    } else {
      incrementMinute()
    }
  }
}

// Operation

function incrementHour() {
  if (!hourBeforeEdit.value) {
    hourBeforeEdit.value = inputHour.value
  }

  if (inputHour.value == 23) {
    inputHour.value = 0
  } else {
    inputHour.value += 1
  }

  if(hourBeforeEdit.value !== inputHour.value) {
    if (!isHourAllowed(inputHour.value)) {
      incrementHour()
    }
    hourBeforeEdit.value = null
  }

  switchMinutesIfItNotAllowed()
}

function decrementHour() {
  if (!hourBeforeEdit.value) {
    hourBeforeEdit.value = inputHour.value
  }

  if (inputHour.value == 0) {
    inputHour.value = 23
  } else {
    inputHour.value -= 1
  }

  if(hourBeforeEdit.value !== inputHour.value) {
    if (!isHourAllowed(inputHour.value)) {
      decrementHour()
    }
    hourBeforeEdit.value = null
  }

  switchMinutesIfItNotAllowed()
}

function incrementMinute() {
  if (!minutesBeforeEdit.value) {
    minutesBeforeEdit.value = inputMinute.value
  }

  if (inputMinute.value == 59) {
    inputMinute.value = 0
  } else {
    inputMinute.value += 1
  }

  if(minutesBeforeEdit.value !== inputMinute.value) {
    if (!isMinutesAllowed(inputMinute.value)) {
      incrementMinute()
    }
    minutesBeforeEdit.value = null
  }
}

function decrementMinute() {
  if (!minutesBeforeEdit.value) {
    minutesBeforeEdit.value = inputMinute.value
  }

  if (inputMinute.value == 0) {
    inputMinute.value = 59
  } else {
    inputMinute.value -= 1
  }

  if(minutesBeforeEdit.value !== inputMinute.value) {
    if (!isMinutesAllowed(inputMinute.value)) {
      decrementMinute()
    }
    minutesBeforeEdit.value = null
  }
}

// Режим вибору годин
const hoursMode = ref(false)
function changeHours(hour) {
  if(isHourAllowed(hour)) {
    inputHour.value = hour
  } else {
    inputHour.value = minHours.value
  }
  hoursMode.value = false
  switchMinutesIfItNotAllowed()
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
        <s-btn width="33%" v-if="isHourAllowed(0)" @click="changeHours(0)">00</s-btn>
        <template v-for="hour in 23" :key="hour">
          <s-btn v-if="isHourAllowed(hour)" width="33%" @click="changeHours(hour)">{{
            hour < 10 ? '0' + hour : hour
          }}</s-btn>
        </template>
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
        <s-btn width="33%" v-if="isMinutesAllowed(0)" @click="changeMinutes(0)">00</s-btn>
        <s-btn width="33%" v-if="isMinutesAllowed(15)" @click="changeMinutes(15)">15</s-btn>
        <s-btn width="33%" v-if="isMinutesAllowed(30)" @click="changeMinutes(30)">30</s-btn>
        <s-btn width="33%" v-if="isMinutesAllowed(45)" @click="changeMinutes(45)">45</s-btn>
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