<script setup>
import { ref, computed } from 'vue'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'

const props = defineProps({
  filled: {
    type: Boolean,
    default: false
  },
  action: {
    type: Boolean,
    default: false
  },
  autoHeight: {
    type: Boolean,
    default: false
  },
  color: {
    type: String,
    default: (props) => (props.filled ? 'primary' : '')
  },
  prependIcon: {
    type: String
  },
  icon: {
    type: String
  },
  iconSize: {
    type: [String, Number],
    default: 32
    // default: (props) => (props.icon && !props.iconSize ? 32 : 32)
  },
  textSize: {
    type: [String, Number],
    default: 16
  },
  minWidth: {
    type: [String, Number]
  },
  maxWidth: {
    type: [String, Number]
  },
  width: {
    type: [String, Number],
    default: (props) => (props.action && !props.width ? 56 : undefined)
  },
  minHeight: {
    type: [String, Number]
  },
  maxHeight: {
    type: [String, Number]
  },
  height: {
    type: [String, Number],
    default: (props) => (props.action && !props.height ? 56 : 48)
  }
})

const isHover = ref(false)

const fontSize = computed(() => {
  return `font-size: ${convertToUnit(props.textSize)}`
})
</script>

<template>
  <v-btn
    v-if="filled"
    :class="{
      'fill-height': autoHeight
    }"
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
    <v-icon v-if="icon" :size="iconSize">{{ icon }}</v-icon>
    <div :style="fontSize">
      <slot />
    </div>
  </v-btn>
  <v-btn
    v-else
    :class="{
      'fill-height': autoHeight
    }"
    :color="color"
    :icon="icon"
    :min-height="minHeight"
    :max-height="maxHeight"
    :height="height"
    :min-width="minWidth"
    :max-width="maxWidth"
    :width="width"
    variant="text"
  >
    <slot v-if="prependIcon" name="prepend-icon">
      <v-icon class="v-btn__prepend" :size="iconSize">{{ prependIcon }}</v-icon>
    </slot>
    <v-icon v-if="icon" :size="iconSize">{{ icon }}</v-icon>
    <div :style="fontSize">
      <slot />
    </div>
  </v-btn>
</template>
