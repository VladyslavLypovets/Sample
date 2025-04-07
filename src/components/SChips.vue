<script setup>
import { ref, onMounted, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { VueDraggable } from 'vue-draggable-plus'

const model = defineModel()
const props = defineProps({
  closable: {
    type: Boolean,
    default: false
  },
  textField: {
    type: String,
    default: 'title'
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
    default: false
  },
  filter: {
    type: Boolean,
    default: false
  },
  readonly: {
    type: Boolean,
    default: false
  },
  force: {
    type: Boolean,
    default: false
  }
})

const { mobile } = useDisplay()
const isDraggable = ref(false)
const sel = ref([])

onMounted(() => {
  model.value?.forEach((el, index) => {
    if (el.selected) {
      sel.value.push(el.id)
    }
  })
})

watch(model, (nv, old) => {
  updateSelected()
}, {
  deep: true
})

function updateChip(index) {
  if (model.value[index].selected) {
    model.value[index].selected = false
    return
  }
  model.value[index].selected = true
}

function deleteChip(chip) {
  console.log(chip)
  model.value = model.value.filter((v) => v.id != chip.id)
}

function updateSelected() {
  sel.value.length = 0
  model.value?.forEach((el, index) => {
    if (el.selected) {
      sel.value.push(el.id)
    }
  })
}

function comparator(a, b) {
  return a.id == b.id
}
</script>

<template>
  <v-chip-group
    class="s-chips"
    :model-value="sel"
    :selected-class="filter ? 'text-warning' : ''"
    :mobile="mobile"
    :disabled="readonly"
    :value-comparator="comparator"
    multiple
    column
    filter
  >
    <VueDraggable
      v-model="model"
      ghostClass="chip-ghost"
      :disabled="!props.draggable"
      :animation="150"
      :delay="100"
      :delayOnTouchOnly="100"
      :forceFallback="props.force"
      @start="isDraggable = true"
      @end="isDraggable = false"
      @update="updateSelected"
      >
      <v-chip
        v-for="(chip, chipIndex) in model"
        class="handle"
        :class="{
          's-chip-readonly': props.readonly
        }"
        :filter="filter && size == 'default'"
        :filter-icon="size == 'default' ? 'mdi-alert-outline' : ''"
        :value="chip.id"
        close-icon="mdi-close"
        :key="chip.id"
        :closable="readonly ? false : closable"
        :size="size"
        :density="size == 'default' ? 'default' : 'comfortable'"
        :ripple="false"
        :draggable="props.draggable"
        @click="updateChip(chipIndex)"
        @click:close.stop="deleteChip(chip)"
        >
        <span class="s-chip text-truncate">{{ chip[props.textField] }}</span>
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
span.sortable-drag {
  opacity: 0 !important;
}
</style>

<style lang="scss">
.s-chip-readonly {
  opacity: 1 !important;
}

.s-chips.v-chip-group {
  padding: unset !important;
}

.s-chips {
  span.v-chip {
    margin: 2px;
  }
}
</style>