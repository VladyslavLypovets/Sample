import STimeField from '@/components/STimeField.vue'
import STimeFieldExample from './examples/STimeField.vue?raw'

export default {
  title: 'SLON/INPUTS/s-time-field',
  component: STimeField
}

export const Default = {
  render: (args) => ({
    components: { STimeField },
    setup() {
      return { args }
    },
    template: `
      <s-time-field v-bind="args"></s-time-field>
    `
  }),
  name: 'Default',
  args: {
    modelValue: undefined
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    }
  },
  parameters: {
    docs: { source: { code: STimeFieldExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Default,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
