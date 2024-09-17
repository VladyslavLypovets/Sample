<script setup>
defineProps({
  color: {
    type: String
  },
  prependIcon: {
    type: String
  },
  icon: {
    type: String
  },
  iconSize: {
    type: [String, Number],
    default: 24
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
</script>

<template>
  <v-btn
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
    <slot>
      <v-icon v-if="icon" :size="iconSize">{{ icon }}</v-icon>
    </slot>
  </v-btn>
</template>
