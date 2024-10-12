import SDateField from '@/components/SDateField.vue'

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
    modelValue: undefined,
    quickDates: [
      'day-before-yesterday',
      'yesterday',
      'today',
      'tomorrow',
      'day-after-tomorrow',
      'day-after-after-tomorrow',
      'in-week',
      'in-two-weeks',
      'in-three-weeks',
      'in-month',
      'in-two-months',
      'in-year'
    ]
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    },
    quickDates: {
      control: 'multi-select',
      options: [
        'day-before-yesterday',
        'yesterday',
        'today',
        'tomorrow',
        'day-after-tomorrow',
        'day-after-after-tomorrow',
        'in-week',
        'in-two-weeks',
        'in-three-weeks',
        'in-month',
        'in-two-months',
        'in-year'
      ]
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

export const Multiple = {
  ...Default,
  args: {
    multiple: true
  },
  parameters: {
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Range = {
  ...Default,
  args: {
    multiple: 'range'
  },
  parameters: {
    viewport: { defaultViewport: 'responsive' }
  }
}
