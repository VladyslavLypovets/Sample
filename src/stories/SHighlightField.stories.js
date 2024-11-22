import SHighlightField from '@/components/SHighlightField.vue'
import SHighlightFieldDefault from './examples/SHighlightField-default.vue?raw'

export default {
  title: 'SLON/INPUTS/s-highlight-field',
  component: SHighlightField,
  argTypes: {
    handler: {
      type: 'function',
      description:
        'Функція яка на вхід отримує text, а на виході видає html з форматуванням кольорами, наприклад span class="text-red"'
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
    modelValue: 'ББ ВВВ ГГ ДД',
    maxWidth: '40ch',
    handler: (text) => {
      return text
        .replace(/ББ/g, '<strong>ББ</strong>')
        .replace(/ВВВ/g, '<em>ВВВ</em>')
        .replace(/ГГ/g, '<span class="text-red">ГГ</span>')
        .replace(/ДД/g, '<span class="text-green">ДД</span>')
    }
  },
  parameters: {
    docs: { source: { code: SHighlightFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Default,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
