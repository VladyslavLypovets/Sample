<script setup>
import SForm from './SForm.vue'
import { ref, reactive } from 'vue'
import { useConfirmDialog } from '@vueuse/core'

defineExpose({
  show
})

const confirmDialog = ref(false)

const defaults = {
  title: 'Заголовок',
  message: 'Повідомлення',
  width: 600,
  height: 'auto'
}
const confirmParams = reactive({
  ...defaults
})

const { reveal, confirm } = useConfirmDialog()

async function show(payload) {
  confirmParams.title = payload?.title ?? defaults.title
  confirmParams.message = payload?.message ?? defaults.message
  confirmParams.width = payload?.width ?? defaults.width
  confirmParams.height = payload?.height ?? defaults.height

  confirmDialog.value = true
  const { data, isCanceled } = await reveal()
  if (!isCanceled) {
    clear()
    return data
  }
}

function clear() {
  confirmParams.nested = {
    ...defaults
  }
}
</script>

<template>
  <s-form
    v-model="confirmDialog"
    variant="confirm"
    cardTextClass="text-uppercase mt-3 mb-1"
    :title="confirmParams?.title"
    :width="confirmParams?.width"
    :height="confirmParams?.height"
    @submit="confirm(true)"
    @cancel="confirm(false)"
  >
    {{ confirmParams?.message }}
  </s-form>
</template>
