<script setup>
import { ref, watch, computed } from 'vue'
import { useDisplay } from 'vuetify'
import SForm from './SForm.vue'
import SBtn from './SBtn.vue'

const model = defineModel()
defineProps({})

const { mobile } = useDisplay()

const selectDialog = ref(false)

function updateModelValue() {
  //model.value = '02.10.2024'
}
</script>

<template>
  <s-form
    v-model="selectDialog"
    variant="date"
    :width="!mobile ? 320 : 'w-100'"
    card-text-class="ma-0 pa-0"
    min-height="464px"
    height="fit-content"
    title-off
    @submit="updateModelValue()"
  >
    <div class="s-date-picker h-100 d-flex align-end">
      <v-date-picker
        v-model="model"
        color="primary"
        width="100%"
        height="'revert-layer'"
        title=""
        rounded="0"
        :show-adjacent-months="false"
      >
        <template #header="{ header }">
          <div class="d-flex justify-space-between align-center px-3 h-100">
            {{ header }}
            <s-btn icon="mdi-calendar-star" color="fff"></s-btn>
          </div>
        </template>
      </v-date-picker>
    </div>
  </s-form>
  <slot name="activator" :props="{ onClick: () => (selectDialog = true) }" />
</template>

<style lang="scss">
// .s-date-poicker-form {
//   min-height: 464px;
// }
.s-date-picker {
  .v-picker-title {
    display: none;
  }
  .v-picker__header {
    height: 60px;
  }
  .v-date-picker-years {
    height: 'revert-layer' !important;
    scrollbar-width: thin;
  }  
}
</style>
