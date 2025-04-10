import SBtnListCode from './examples/SBtnList.vue?raw'
import SBtnListReturnObjectCode from './examples/SBtnList-returnObject.vue?raw'
import SBtnList from '@/components/SBtnList.vue'

export default {
  title: 'SLON/BUTTONS/s-btn-list',
  component: SBtnList,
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
    modelValue: 'success',
    hideSelected: false,
    items: [
      {
        icon: 'mdi-numeric-1-box-outline',
        text: 'Текст 1',
        value: 'none'
      },
      {
        icon: 'mdi-numeric-2-box-outline',
        color: 'primary',
        text: 'Текст 2',
        value: 'general'
      },
      {
        icon: 'mdi-numeric-3-box-outline',
        color: 'success',
        text: 'Текст 3',
        value: 'success'
      },
      {
        icon: 'mdi-numeric-4-box-outline',
        color: 'warning',
        text: 'Текст 4',
        value: 'warning'
      },
      {
        icon: 'mdi-numeric-5-box-outline',
        color: 'error',
        text: 'Текст 5',
        value: 'error'
      }
    ],
    readOnly: false,
    disabled: false,
    menuWidth: '140px',
    menuMaxHeight: '384px'
  },
  parameters: {
    docs: { source: { code: SBtnListCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ReturnObject = {
  render: (args) => ({
    components: { SBtnList },
    setup() {
      return { args }
    },
    template: `
      <s-btn-list v-bind="args" />
    `
  }),
  name: 'ReturnObject',
  args: {
    modelValue: {
      icon: 'mdi-numeric-1-box-outline',
      text: 'Текст 1',
      value: 'none'
    },
    hideSelected: false,
    items: [
      {
        icon: 'mdi-numeric-1-box-outline',
        text: 'Текст 1',
        value: 'none'
      },
      {
        icon: 'mdi-numeric-2-box-outline',
        color: 'primary',
        text: 'Текст 2',
        value: 'general'
      },
      {
        icon: 'mdi-numeric-3-box-outline',
        color: 'success',
        text: 'Текст 3',
        value: 'success'
      },
      {
        icon: 'mdi-numeric-4-box-outline',
        color: 'warning',
        text: 'Текст 4',
        value: 'warning'
      },
      {
        icon: 'mdi-numeric-5-box-outline',
        color: 'error',
        text: 'Текст 5',
        value: 'error'
      }
    ],
    readOnly: false,
    disabled: false,
    returnObject: true,
    menuWidth: '140px',
    menuMaxHeight: '384px'
  },
  parameters: {
    docs: { source: { code: SBtnListReturnObjectCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
