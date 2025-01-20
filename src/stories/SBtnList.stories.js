import SBtnListCode from './examples/SBtnList.vue?raw'
import SBtnList from '@/components/SBtnList.vue'

export default {
  title: 'SLON/BUTTONS/s-btn-list',
  component: SBtnList
}

export const Example = {
  render: (args) => ({
    components: { SBtnList },
    setup() {
      return { args }
    },
    template: `
      <s-btn-list v-bind="args" />
    `
  }),
  name: 'Example',
  args: {
    modelValue: {
      icon: 'mdi-numeric-1-box-outline',
    },
    hideSelected: false,
    items: [
      {
        icon: 'mdi-numeric-1-box-outline',
        text: 'Текст 1'
      },
      {
        icon: 'mdi-numeric-2-box-outline',
        color: 'primary',
        text: 'Текст 2'
      },
      {
        icon: 'mdi-numeric-3-box-outline',
        color: 'success',
        text: 'Текст 3'
      },
      {
        icon: 'mdi-numeric-4-box-outline',
        color: 'warning',
        text: 'Текст 4'
      },
      {
        icon: 'mdi-numeric-5-box-outline',
        color: 'error',
        text: 'Текст 5'
      },
    ],
    readOnly: false,
    disabled: false
  },
  parameters: {
    docs: { source: { code: SBtnListCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}