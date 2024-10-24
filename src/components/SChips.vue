<script setup>
import { ref, reactive, onMounted } from 'vue'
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
const sel = reactive([])

onMounted(() => {
  model.value?.forEach((el, index) => {
    if (el.selected) {
      sel.push(index)
    }
  })
})

function updateChip(index) {
  if (model.value[index].selected) {
    model.value[index].selected = false
    return
  }
  model.value[index].selected = true
}

function deleteChip(chip) {
  model.value = model.value.filter((v) => v.id != chip.id)
}
</script>

<template>
  <v-chip-group
    ref="chip-group"
    class="s-chips"
    :model-value="sel"
    :selected-class="filter ? 'text-warning' : ''"
    :mobile="mobile"
    :disabled="readonly"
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
        v-for="(chip, chipIndex) in model"
        :class="{
          's-chip-readonly': props.readonly
        }"
        :filter="filter && size == 'default'"
        :filter-icon="size == 'default' ? 'mdi-alert-outline' : ''"
        close-icon="mdi-close"
        :key="chip.id"
        :closable="readonly ? false : closable"
        :size="size"
        :density="size == 'default' ? 'default' : 'comfortable'"
        :ripple="false"
        :draggable="draggable"
        @click="updateChip(chipIndex)"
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

<style lang="scss">
.s-chip-readonly {
  opacity: 100!important;
}
</style>
