<script setup>
defineProps({
  vertical: {
    type: Boolean
  },
  border: {
    type: [Boolean, Number, String],
    default: 'border-thin'
  },
  vdivided: {
    type: Boolean
  },
  vadivided: {
    type: Boolean
  },
  wdivided: {
    type: Boolean
  },
  wadivided: {
    type: Boolean
  }
})
</script>

<template>
  <v-btn-group
    class="s-btn-group"
    :class="{
      'd-flex flex-column': vertical,
      's-btn-group-wdivided': wdivided,
      's-btn-group-wadivided': wadivided,
      's-btn-group-vdivided': vdivided,
      's-btn-group-vadivided': vadivided
    }"
    :border="border"
  >
    <slot />
  </v-btn-group>
</template>

<style lang="scss" scoped>
.s-btn-group {
  width: fit-content;
  height: fit-content;
}
</style>

<style lang="scss">
// wdivided
.s-btn-group-wdivided .v-btn:not(:last-child) {
  border-inline-end-width: thin;
  border-inline-end-style: solid;
  border-inline-end-color: rgba(var(--v-border-color), var(--v-border-opacity));
}

// wadivided
.s-btn-group-wadivided .v-btn:nth-child(n) {
  border-inline-end-width: thin;
  border-inline-end-style: solid;
  border-inline-end-color: rgba(var(--v-border-color), var(--v-border-opacity));
}

.s-btn-group-wadivided .v-btn:first-child {
  border-inline-start-width: thin;
  border-inline-start-style: solid;
  border-inline-start-color: rgba(var(--v-border-color), var(--v-border-opacity));
}

// vdivided
.s-btn-group-vdivided .v-btn:not(:last-child) {
  border-bottom-width: thin;
  border-bottom-style: solid;
  border-bottom-color: rgba(var(--v-border-color), var(--v-border-opacity));
}

// vadivided
.s-btn-group-vadivided .v-btn:nth-child(n) {
  border-bottom-width: thin;
  border-bottom-style: solid;
  border-bottom-color: rgba(var(--v-border-color), var(--v-border-opacity));
  border-top-width: thin;
  border-top-style: solid;
  border-top-color: rgba(var(--v-border-color), var(--v-border-opacity));
}

.s-btn-group-vadivided .v-btn:first-child {
  border-top-width: thin;
  border-top-style: solid;
  border-top-color: rgba(var(--v-border-color), var(--v-border-opacity));
}
</style>
