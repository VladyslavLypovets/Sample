import SHighlightField from '@/components/SHighlightField.vue'

export default {
  title: 'SLON/INPUTS/s-highlight-field',
  component: SHighlightField,
  argTypes: {
    handler: {
      type: 'function',
      description:
        'Функція яка на вхід отримує text, а на виході видає html з span class="text-red"'
    }
  }
}

export const Default = {
  render: (args) => ({
    components: { SHighlightField },
    setup() {
      return { args }
    },
    template: `
      <s-highlight-field v-bind="args" />
    `
  }),
  name: 'Default',
  args: {
    modelValue: 'test',
    maxWidth: '40ch',
    handler: (text) => {
      return `<span class="text-red">${text}</span>`
    }
  },
  parameters: {
    viewport: { defaultViewport: 'responsive' }
  }
}
