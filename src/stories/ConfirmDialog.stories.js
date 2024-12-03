import { VBtn } from "vuetify/lib/components/index.mjs"
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import { useTemplateRef } from 'vue'
import ConfirmDialogExample from './examples/ConfirmDialog.vue?raw'

export default {
  title: 'SLON/SERVICES/ConfirmDialog',
  component: ConfirmDialog,
  subcomponents: { VBtn }
}

export const Desktop = {
  render: (args) => ({
    components: { ConfirmDialog, VBtn },
    setup() {
      const confirmDialogRef = useTemplateRef('confirm-dialog')

      function confirmDialog(payload) {
        return confirmDialogRef.value.show(payload)
      }
      return { confirmDialog, args }
    },
    template: `
      <s-btn2 @click="confirmDialog(args)" prepend-icon="mdi-trash-can" color="error">Confirm</s-btn2>
      <ConfirmDialog ref="confirm-dialog" />
    `
  }),
  name: 'Desktop',
  args: {
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені, що хочете видалити це?',
    width: 600,
    height: 'auto'
  },
  parameters: {
    docs: { source: { code: ConfirmDialogExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  name: 'Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
