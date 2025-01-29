<script setup>
import { ref, computed, toRef, provide, inject, onMounted } from 'vue'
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

const contentEl = ref(null)
const sBottomMenu = ref(null)

onMounted(() => {
  useActivator(props, {
    isActive,
    isTop: localTop,
    contentEl
  })

  // Обробник кліків
  if (sBottomMenu) {
    useEventListener(sBottomMenu, 'click', () => {
      const closeTopMenu = inject('closeTopMenu', null)
      if (props.submenu && closeTopMenu) {
        closeTopMenu()
      } else {
        collapse()
      }
    })
  }
})

// Ін'єкція closeTopMenu з безпечною перевіркою
const closeTopMenu = inject('closeTopMenu', null)
if (!props.submenu) {
  provide('closeTopMenu', collapse)
}

function collapse() {
  model.value = false
}
</script>

<template>
  <v-bottom-sheet ref="contentEl" class="s-bottom-menu" v-model="model" persistent>
    <v-list ref="sBottomMenu" class="s-list cursor-pointer" slim>
      <slot />
    </v-list>
    <v-btn class="border-t" height="60px" block @click.stop="collapse()" flat>
      <v-icon v-if="submenu" size="32">mdi-arrow-left</v-icon>
      <v-icon v-else size="32">mdi-backburger</v-icon>
    </v-btn>
  </v-bottom-sheet>
  <slot name="activator" :props="{ onClick: () => (model = true) }" />
</template>

<style lang="scss">
.s-bottom-menu {
  .v-overlay__scrim {
    background: gray;
    opacity: 1;
  }

  .v-overlay__content {
    max-height: 100%;
    margin: unset;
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
</style>
