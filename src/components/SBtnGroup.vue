<script setup>
defineProps({
  vertical: {
    type: Boolean
  },
  verticalDivided: {
    type: Boolean
  },
  horizontalDivided: {
    type: Boolean
  }
})
</script>

<template>
  <v-btn-group
    class="s-btn-group"
    :class="{
      'd-flex flex-column': vertical,
      's-btn-group-wdivided': !vertical ? horizontalDivided : undefined,
      's-btn-group-vdivided': vertical ? verticalDivided : undefined
    }"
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
.s-btn-group {
  .v-icon {
    opacity: 100!important;
  }
}

// btn horizontal divided
.s-btn-group-wdivided .v-btn:not(:last-child) {
  border-inline-end-width: thin;
  border-inline-end-style: solid;
  border-inline-end-color: rgba(var(--v-border-color), var(--v-border-opacity));
}

// btn vertical divided
.s-btn-group-vdivided .v-btn:not(:last-child) {
  border-bottom-width: thin;
  border-bottom-style: solid;
  border-bottom-color: rgba(var(--v-border-color), var(--v-border-opacity));
}
</style>
