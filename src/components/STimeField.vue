<script setup>
import { ref } from 'vue'
import { useDisplay } from 'vuetify'
import { useElementHover } from '@vueuse/core'

const time = defineModel()
defineProps({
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
</script>

<template>
  <v-text-field
    ref="timeField"
    class="s-time-field"
    v-model="time"
    label="Час"
    width="8ch"
    readonly
    @focus="setActive(true)"
    @blur="setActive(false)"
  >
    <v-dialog
      :close-on-content-click="false"
      activator="parent"
      transition="scale-transition"
      :width="mobile ? undefined : 'auto'"
      :fullscreen="mobile"
    >
      <v-time-picker v-model="time" full-width></v-time-picker>
    </v-dialog>

    <template v-if="mobile || isActive || isHovered" #append-inner>
      <v-icon v-if="time != null" @click.stop="clearField">mdi-close</v-icon>
      <v-icon v-else>mdi-clock-outline</v-icon>
    </template>
  </v-text-field>
</template>

<style lang="scss">
.s-time-field {
  .v-field__input {
    padding-inline: unset;
  }
}
</style>
