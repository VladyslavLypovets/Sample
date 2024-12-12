import STimeField from '@/components/STimeField.vue'
import STimeFieldCode from './examples/STimeField-default.vue?raw'
import STimeFieldAllowedTimeCode from './examples/STimeField-allowedTime.vue?raw'

export default {
  title: 'SLON/INPUTS/s-time-field',
  component: STimeField
}

export const Desktop = {
  render: (args) => ({
    components: { STimeField },
    setup() {
      return { args }
    },
    template: `
      <s-time-field v-bind="args"></s-time-field>
    `
  }),
  name: 'Desktop',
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
    docs: { source: { code: STimeFieldCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const AllowedTime = {
  render: (args) => ({
    components: { STimeField },
    setup() {
      return { args }
    },
    template: `
      <s-time-field v-bind="args"></s-time-field>
    `
  }),
  name: 'AllowedTime',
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
    docs: { source: { code: STimeFieldAllowedTimeCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}