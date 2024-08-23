import { setup } from '@storybook/vue3'
import { defineComponent, ref, watchEffect } from 'vue'
import vuetify from '../src/plugins/vuetify.js'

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
    components: { WrappedComponent },
    template: `
        <v-app>
          <v-main>
            <wrapped-component />
          </v-main>
        </v-app>
      `
  })
}
