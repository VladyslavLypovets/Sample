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
      color: 'primary'
    },
    hideSelected: false,
    items: [
      {
        icon: 'mdi-numeric-1-box-outline',
        color: 'primary',
        text: 'Text 1'
      },
      {
        icon: 'mdi-numeric-2-box-outline',
        color: 'warning',
        text: 'Text 2'
      },
      {
        icon: 'mdi-numeric-3-box-outline',
        color: 'error',
        text: 'Text 3'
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