import SEmailField from '@/components/SEmailField.vue'
import SEmailFieldExample from './examples/SEmailField.vue?raw'

export default {
  title: 'SLON/INPUTS/s-email-field',
  component: SEmailField
}

export const Default = {
  render: (args) => ({
    components: { SEmailField },
    setup() {
      return { args }
    },
    template: `
      <s-email-field v-bind="args" />
    `
  }),
  name: 'По замовчуванню',
  args: {
    modelValue: '',
    maxWidth: '24ch'
  },
  parameters: {
    docs: { source: { code: SEmailFieldExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
