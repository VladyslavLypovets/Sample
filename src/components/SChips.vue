<script setup>
import { computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'

const model = defineModel()
const props = defineProps({
  closable: {
    type: Boolean
  },
  size: {
    type: String,
    default: 'default',
    validator(value, props) {
      return ['x-small', 'default'].includes(value)
    }
  }
})

const selected = computed(() => {
  return model.value?.map(v => {
    if (v.selected) {
      return v.id
    }
  })
})

function updateChips(selected, chip) {
  var el = model.value.find((v) => v.id == chip.id)
  if (el) {
    el.selected = selected.value
  }
}

function deleteChip(chip) {
  model.value = model.value.filter((v) => v.id != chip.id)
}
</script>

<template>
  <v-chip-group :model-value="selected" selected-class="text-warning" multiple column>
    <VueDraggable v-model="model" :animation="150">
      <v-chip
        v-for="chip in model"
        :filter="chip.selected"
        filter-icon="mdi-alert-outline"
        close-icon="mdi-close"
        :key="chip.id"
        :closable="closable"
        :size="size"
        :density="size == 'default' ? 'default' : 'comfortable'"
        @group:selected="updateChips($event, chip)"
        @click:close.stop="deleteChip(chip)"
      >
        <span class="s-chip text-truncate">{{ chip.title }}</span>
        <v-tooltip
          v-if="chip.title.length > 20"
          activator="parent"
          open-delay="500"
          :text="chip.title"
        />
      </v-chip>
    </VueDraggable>
  </v-chip-group>
</template>

<style lang="scss" scoped>
.s-chip {
  max-width: 20ch;
}
</style>
