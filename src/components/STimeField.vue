<script setup>
import { ref, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { useElementHover } from '@vueuse/core'
import STimePicker from './STimePicker.vue'

const time = defineModel()
defineProps({
  class: String,
  allowedHours: [Function, Array],
  allowedMinutes: [Function, Array],
  disabled: {
    type: Boolean,
    default: false
  },
  readonly: {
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
      hours < 10 ? hours = `0${hours}` : hours

      let minutes = value.getMinutes()
      minutes < 10 ? minutes = `0${minutes}` : minutes

      time.value = `${hours}:${minutes}`
    }

    if (!value) return

    if (value?.length != 5) {
      console.error('STimeField передане вхідне значення v-model має бути типу Date або строка формату "23:00"')
      time.value = ''
    }
  },
  { immediate: true }
)

const timeField = ref()
const isHovered = useElementHover(timeField)

const isActive = ref(false)
function setActive(value) {
  if (!mobile.value) {
    isActive.value = value
  }
}

function clearField() {
  if (time.value) {
    time.value = null
  }
}

function test(activator) {
  console.log('test click ', activator)
  if (time.value) return
  activator()
}
</script>

<template>
  <s-time-picker v-model="time">
    <template #activator="{ props: { onClick: activatorFn } }">
      <v-text-field
        ref="timeField"
        class="s-time-field"
        v-model="time"
        label="Час"
        width="8ch"
        readonly
        @click="test(activatorFn)"
        @focus="setActive(true)"
        @blur="setActive(false)"
      >
        <!-- <v-dialog
      :close-on-content-click="false"
      activator="parent"
      transition="scale-transition"
      :width="mobile ? undefined : 'auto'"
      :fullscreen="mobile"
    >
      <v-time-picker v-model="time" full-width></v-time-picker>
    </v-dialog> -->
        <template v-if="mobile || isActive || isHovered || !time" #append-inner>
          <v-icon v-if="time != null" @click.stop="clearField">mdi-close</v-icon>
          <v-icon v-else>mdi-clock-outline</v-icon>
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
