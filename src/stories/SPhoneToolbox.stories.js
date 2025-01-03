import SPhoneToolbox from "@/components/SPhoneToolbox.vue"
import SPhoneToolboxCode from "./examples/SPhoneToolbox.vue?raw"

export default {
  title: 'SLON/INPUTS/s-phone-toolbox',
  component: SPhoneToolbox
}

export const Desktop = {
  render: (args) => ({
    components: { SPhoneToolbox },
    setup() {
      return { args }
    },
    template: `
      <s-phone-toolbox v-bind="args"></s-phone-toolbox>
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: '+380985777777'
  },
  parameters: {
    docs: { source: { code: SPhoneToolboxCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}