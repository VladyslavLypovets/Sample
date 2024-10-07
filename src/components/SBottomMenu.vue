<script setup>
import { useTemplateRef, computed, toRef, provide, inject } from 'vue'
import { useEventListener } from '@vueuse/core'
import { makeActivatorProps, useActivator } from 'vuetify/lib/components/VOverlay/useActivator.mjs'
import { useStack } from 'vuetify/lib/composables/stack.mjs'

const model = defineModel()
const props = defineProps({
  ...makeActivatorProps(),
  submenu: Boolean,
  disabled: Boolean,
  _disableGlobalStack: Boolean
})

const isActive = computed({
  get: () => model.value,
  set: (v) => {
    if (!(v && props.disabled)) model.value = v
  }
})

const { localTop } = useStack(isActive, toRef(props, 'zIndex'), props._disableGlobalStack)
const contentEl = useTemplateRef('contentEl')
useActivator(props, {
  isActive,
  isTop: localTop,
  contentEl
})

const closeTopMenu = inject('closeTopMenu')
if (!props.submenu) {
  provide('closeTopMenu', collapse)
}

const list = useTemplateRef('s-bottom-menu')
useEventListener(list, 'click', () => {
  if (props.submenu) {
    closeTopMenu()
    return
  }

  collapse()
})

function collapse() {
  model.value = false
}
</script>

<template>
  <v-bottom-sheet ref="content-el" class="s-bottom-menu" v-model="model" persistent>
    <v-list ref="s-bottom-menu" class="s-list" slim>
      <slot />
      <v-list-item class="d-flex justify-center" height="60px" @click.stop="collapse()">
        <v-icon v-if="submenu" size="32">mdi-arrow-left</v-icon>
        <v-icon v-else size="32">mdi-backburger</v-icon>
      </v-list-item>
    </v-list>
  </v-bottom-sheet>
  <slot name="activator" :props="{ onClick: () => collapse() }" />
</template>

<style lang="scss">
.s-bottom-menu {
  .v-overlay__scrim {
    background: gray;
    opacity: 1;
  }

  .v-icon.v-theme--light {
    color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
    opacity: unset !important;
  }

  .v-icon.v-theme--dark {
    color: rgba(var(--v-theme-on-surface), 1);
    opacity: unset !important;
  }
}

.s-list {
  .v-list-item:not(:last-child) {
    border-bottom-width: thin;
    border-bottom-style: solid;
    border-bottom-color: rgba(var(--v-border-color), var(--v-border-opacity));
  }
}
</style>
