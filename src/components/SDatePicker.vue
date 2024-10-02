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
  model.value = '02.10.2024'
}
</script>

<template>
  <s-form
    v-model="selectDialog"
    variant="date"
    :width="!mobile ? 320 : 'w-100'"
    height="320"
    title-off
    @submit="updateModelValue()"
  >
  </s-form>
  <slot name="activator" :props="{ onClick: () => (selectDialog = true) }" />
</template>

<style lang="scss" scoped></style>
