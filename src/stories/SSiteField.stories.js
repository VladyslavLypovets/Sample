import SSiteField from '@/components/SSiteField.vue'
import SSiteFieldDefault from './examples/SSiteField-default.vue?raw'

export default {
  title: 'SLON/INPUTS/s-site-field',
  component: SSiteField
}

export const Default = {
  render: (args) => ({
    components: { SSiteField },
    setup() {
      return { args }
    },
    template: `
      <s-site-field v-bind="args" />
    `
  }),
  name: 'Default',
  args: {
    modelValue: ''
  },
  parameters: {
    docs: { source: { code: SSiteFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultMobile = {
  ...Default,
  name: 'Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
