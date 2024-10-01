<script setup>
import { ref } from 'vue'
import SForm from './SForm.vue'

const model = defineModel()
defineProps({

})

const selectDialog = ref(false)
</script>

<template>
  <s-form v-model="selectDialog" variant="time" title-off>
    ТЕСТ
  </s-form>
  <slot name="activator" :props="{ onClick: () => (selectDialog = true) }" />
</template>

<style lang="scss" scoped>

</style>