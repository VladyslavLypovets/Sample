import SNumberInput from "@/components/SNumberInput.vue"

export default {
  title: 'SLON/INPUTS/s-number-input',
  component: SNumberInput,
}

export const Default = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input v-bind="args" />
    `
  }),
  name: 'Default',
  args: {
    modelValue: 1000000,
    min: 0,
    max: 1000000,
    step: 1,
    hint: '',
    label: 'Ціна',
    prefix: '',
    suffix: 'грн',
    roundingMethod: '',
    inputMode: ''
  },
  argTypes: {
    roundingMethod: {
      type: 'enum',
      control: 'select',
      options: [
        'nearest',
        'floor',
        'ceil'
      ]
    },
    inputMode: {
      type: 'enum',
      control: 'select',
      options: [
        'numeric',
        'decimal',
      ]
    }
  },
  parameters: {
    //docs: { source: { code: SHighlightFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}