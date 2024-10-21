import SPasswordField from '@/components/SPasswordField.vue'
import SPasswordFieldExample from './examples/SPasswordField.vue?raw'

export default {
  title: 'SLON/INPUTS/s-password-field',
  component: SPasswordField
}

export const Default = {
  render: (args) => ({
    components: { SPasswordField },
    setup() {
      return { args }
    },
    template: `
      <s-password-field v-bind="args" />
    `
  }),
  name: 'По замовчуванню',
  args: {
    modelValue: 'password',
    maxWidth: '24ch',
    minWidth: '',
    width: ''
  },
  parameters: {
    docs: { source: { code: SPasswordFieldExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
