import SDateField from "@/components/SDateField.vue";

export default {
  title: 'SLON/INPUTS/s-date-field',
  component: SDateField
  //subcomponents: { SBtn, VTextField }
}

export const Default = {
  render: (args) => ({
    components: { SDateField },
    setup() {
      return { args }
    },
    template: `
      <s-date-field v-bind="args"></s-date-field>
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