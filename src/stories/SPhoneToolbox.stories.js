import SPhoneToolbox from "@/components/SPhoneToolbox.vue"

export default {
  title: 'SLON/INPUTS/s-phone-toolbox',
  component: SPhoneToolbox
}

export const Default = {
  render: (args) => ({
    components: { SPhoneToolbox },
    setup() {
      return { args }
    },
    template: `
      <s-phone-toolbox v-bind="args"></s-phone-toolbox>
    `
  }),
  name: 'Default',
  args: {
    modelValue: '+380985777777'
  },
  parameters: {
    //docs: { source: { code: STimeFieldExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Default,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}