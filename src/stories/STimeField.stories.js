import STimeField from '@/components/STimeField.vue'

export default {
  title: 'SLON/INPUTS/s-time-field',
  component: STimeField
  //subcomponents: { SBtn, VTextField }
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
      type: "text",
      control: 'text'
    }
  },
  parameters: {
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Default,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
