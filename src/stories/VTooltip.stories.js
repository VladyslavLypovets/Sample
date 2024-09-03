import { VTooltip, VBtn } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON BLUEPRINT/Containment/VTooltip',
  component: VTooltip
}

export const Default = {
  render: (args) => ({
    components: { 'v-tooltip': VTooltip, 'v-btn': VBtn },
    setup() {
      return { args }
    },
    template: `
        <v-btn>
          Наведи, зачекай, посміхнись
          <v-tooltip
            v-bind="args"
            activator="parent"
            location="end"
          >Приклад tooltip повідомлення</v-tooltip>
        </v-btn>
      `
  }),
  name: 'По замовчуванню',
  args: {
    'open-delay': 3000,
    'location': 'end'
  },
  parameters: {
    docs: { source: { format: true, language: 'html' } },
    // viewport: { defaultViewport: 'desktop' }
  },
  tags: ['autodocs'],
}
