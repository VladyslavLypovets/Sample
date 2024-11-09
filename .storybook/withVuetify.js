import { setup } from '@storybook/vue3'
import { defineComponent, ref, provide, watchEffect, useTemplateRef } from 'vue'
import vuetify from '../src/plugins/vuetify.js'
import { VApp, VMain, VContainer } from 'vuetify/components'
import SSnackbarQueue from '../src/components/SSnackbarQueue.vue'
import ConfirmDialog from '../src/components/ConfirmDialog.vue'

export const withVuetify = (Story, context) => {
  setup((app) => {
    app.use(vuetify)
  })

  const theme = ref(context.globals.theme)
  watchEffect(() => {
    vuetify.theme.global.name.value = theme.value
  })

  const WrappedComponent = Story(context)

  return defineComponent({
    components: {
      WrappedComponent,
      'v-app': VApp,
      'v-main': VMain,
      'v-container': VContainer,
      SSnackbarQueue,
      ConfirmDialog
    },
    setup() {
      // notify
      const messages = ref([])
      function notify(msg) {
        messages.value.push(msg)
      }
      provide('notify', notify)

      // confirmDialog
      const confirmDialogRef = useTemplateRef('confirm-dialog')

      function confirmDialog(payload) {
        return confirmDialogRef.value.show(payload)
      }
      provide('confirmDialog', confirmDialog)

      return { messages }
    },
    template: `
        <v-app>
          <v-main>
            <v-container fluid>
              <wrapped-component />
              <SSnackbarQueue v-model="messages" />
              <ConfirmDialog ref="confirm-dialog" />
            </v-container>
          </v-main>
        </v-app>
      `
  })
}
