<script setup>
import { onMounted, ref } from 'vue'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'

const model = defineModel()
const selected = ref()

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  hideSelected: {
    type: Boolean,
    default: false
  },
  iconSize: {
    type: Boolean,
    default: undefined
  },
  block: {
    type: Boolean,
    default: false
  },
  width: {
    type: String,
    default: ''
  },
  maxWidth: {
    type: String,
    default: ''
  },
  minWidth: {
    type: String,
    default: ''
  },
  height: {
    type: String,
    default: ''
  },
  maxHeight: {
    type: String,
    default: ''
  },
  minHeight: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  readOnly: {
    type: Boolean,
    default: false
  },
  returnObject: {
    type: Boolean,
    default: false
  },
  menuWidth: {
    type: [String, Number],
    default: 140
  },
  menuMaxHeight: {
    type: [String, Number],
    default: 384
  }
})

onMounted(() => {
  const defaultItem = props.items[0]

  if (!model.value && defaultItem) {
    selectItem(defaultItem, true)
    return
  }

  if (model.value && props.returnObject) {
    selectItem(model.value, true)
  }

  if (model.value && !props.returnObject) {
    const item = props.items.find(v => v.value == model.value)
    selectItem(item ? item : defaultItem, true)
  }
})

function selectItem(item, onMounted = false) {
  if (onMounted || !props.readOnly) {
    selected.value = item
    model.value = props.returnObject ? item : item.value
  }
}
</script>

<template>
  <v-menu v-if="model && items.length" :disabled="disabled">
    <template v-slot:activator="{ props }">
      <s-btn v-bind="props" :icon="selected?.icon" :color="selected?.color" :block="block" :width="width"
        :max-width="maxWidth" :min-width="minWidth" :height="height" :max-height="maxHeight" :min-height="minHeight"
        :icon-size="iconSize" :disabled="disabled"></s-btn>
    </template>
    <v-list class="text-uppercase s-list cursor-pointer" :max-height="convertToUnit(menuMaxHeight)"
      :width="convertToUnit(menuWidth)">
      <template v-for="(item, index) in items" :key="index">
        <v-list-item v-if="!hideSelected || selected.icon + selected.color !== item.icon + item.color" :value="index"
          @click="selectItem(item)">
          <template #prepend>
            <v-icon :color="item.color" :class="item.color ? 'opacity-100' : ''">
              {{ item.icon }}
            </v-icon>
          </template>
          {{ item.text }}
        </v-list-item>
      </template>
    </v-list>
  </v-menu>
</template>
