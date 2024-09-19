<script setup>
import { ref } from 'vue'

defineProps({
  color: {
    type: String,
    default: 'primary'
  },
  prependIcon: {
    type: String
  },
  icon: {
    type: String
  },
  textSize: {
    type: [String, Number],
    default: 14
  },
  iconSize: {
    type: [String, Number],
    default: 18
  },
  minWidth: {
    type: [String, Number]
  },
  maxWidth: {
    type: [String, Number]
  },
  width: {
    type: [String, Number]
  },
  minHeight: {
    type: [String, Number]
  },
  maxHeight: {
    type: [String, Number]
  },
  height: {
    type: [String, Number]
  }
})

const isHover = ref(false)
</script>

<template>
  <v-btn
    :icon="icon"
    :color="isHover ? color : null"
    :variant="isHover ? 'flat' : 'tonal'"
    :min-height="minHeight"
    :max-height="maxHeight"
    :height="height"
    :min-width="minWidth"
    :max-width="maxWidth"
    :width="width"
    @mouseover="isHover = true"
    @mouseleave="isHover = false"
  >
    <slot v-if="prependIcon" name="prepend-icon">
      <v-icon class="v-btn__prepend" :size="iconSize">{{ prependIcon }}</v-icon>
    </slot>
    <slot>
      <v-icon v-if="icon" :size="iconSize">{{ icon }}</v-icon>
    </slot>
  </v-btn>
</template>
