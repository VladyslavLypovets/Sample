<script setup>
import { ref, computed } from 'vue'
import { useDisplay } from 'vuetify'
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
  },
  draggable: {
    type: Boolean,
    default: true
  },
  filter: {
    type: Boolean,
    default: true
  },
  readonly: {
    type: Boolean
  }
})

const { mobile } = useDisplay()
const isDraggable = ref(false)

const selected = computed(() => {
  return model.value?.map((v) => {
    if (v.selected) {
      return v.id
    }
  })
})

function updateChips(selected, chip) {
  if (props.readonly || !props.filter) return

  let el = model.value.find((v) => v.id === chip.id)
  console.log("el ", el)
  if (el) {
    el.selected = selected.value
  }
}

function deleteChip(chip) {
  model.value = model.value.filter((v) => v.id != chip.id)
}
</script>

<template>
  <v-chip-group
    class="s-chips"
    :model-value="selected"
    :selected-class="filter ? 'text-warning' : ''"
    :mobile="mobile"
    multiple
    column
  >
    <VueDraggable
      v-model="model"
      ghostClass="chip-ghost"
      :disabled="!draggable"
      :animation="150"
      :delay="500"
      @start="isDraggable = true"
      @end="isDraggable = false"
    >
      <v-chip
        v-for="chip in model"
        :filter="filter && size == 'default' ? chip.selected : false"
        :filter-icon="size == 'default' ? 'mdi-alert-outline' : ''"
        close-icon="mdi-close"
        :key="chip.id"
        :closable="readonly ? false : closable"
        :size="size"
        :density="size == 'default' ? 'default' : 'comfortable'"
        :ripple="false"
        draggable
        @group:selected="updateChips($event, chip)"
        @click:close.stop="deleteChip(chip)"
      >
        <span class="s-chip text-truncate">{{ chip.title }}</span>
        <v-tooltip
          v-if="chip.title.length > 20"
          activator="parent"
          open-delay="1000"
          location="top"
          :text="chip.title"
          :disabled="isDraggable"
        />
      </v-chip>
    </VueDraggable>
  </v-chip-group>
</template>

<style lang="scss" scoped>
.s-chip {
  max-width: 20ch;
}

.chip-ghost {
  opacity: 1 !important;
}
</style>
