import VBtnDefault from '@/components/VBtnDefault.vue'
import VBtnDefaultIconText from './examples/VBtnDefault-icon-text.vue?raw'
import VBtnDefaultOnlyText from './examples/VBtnDefault-only-text.vue?raw'
import VBtnDefaultIcon from './examples/VBtnDefault-icon.vue?raw'

export default {
  title: 'SLON/Buttons/v-btn-default',
  component: VBtnDefault
}

export const IconText = {
  render: (args) => ({
    components: { VBtnDefault },
    setup() {
      return { args }
    },
    template: `
      <v-btn-default v-bind="args">{{args.default}}</v-btn-default>
      <v-btn-default class="ml-2" :prependIcon="args.prependIcon" color="primary">{{args.default}}</v-btn-default>
      <v-btn-default class="ml-2" :prependIcon="args.prependIcon" color="success">{{args.default}}</v-btn-default>
    `
  }),
  name: 'ICON & TEXT',
  args: {
    default: 'Кнопка з іконкою',
    color: '',
    prependIcon: 'mdi-account',
    iconSize: '24px',
    height: '',
    minHeight: '',
    maxHeight: '',
    width: '',
    minWidth: '',
    maxWidth: ''
  },
  parameters: {
    docs: { source: { code: VBtnDefaultIconText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const OnlyText = {
  render: (args) => ({
    components: { VBtnDefault },
    setup() {
      return { args }
    },
    template: `
      <v-btn-default v-bind="args">{{args.default}}</v-btn-default>
      <v-btn-default class="ml-2" color="primary">{{args.default}}</v-btn-default>
      <v-btn-default class="ml-2" color="success">{{args.default}}</v-btn-default>
    `
  }),
  name: 'ONLY TEXT',
  args: {
    default: 'Кнопка текстова',
    color: '',
    height: '',
    minHeight: '',
    maxHeight: '',
    width: '',
    minWidth: '',
    maxWidth: ''
  },
  parameters: {
    docs: { source: { code: VBtnDefaultOnlyText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const OnlyIcon = {
  render: (args) => ({
    components: { VBtnDefault },
    setup() {
      return { args }
    },
    template: `
      <v-btn-default v-bind="args" />
      <v-btn-default class="ml-2" v-bind="args" color="primary" />
      <v-btn-default class="ml-2" v-bind="args" color="success" />
    `
  }),
  name: 'ONLY ICON',
  args: {
    color: '',
    icon: 'mdi-phone',
    iconSize: '24px',
    height: '',
    minHeight: '',
    maxHeight: '',
    width: '',
    minWidth: '',
    maxWidth: ''
  },
  parameters: {
    docs: { source: { code: VBtnDefaultIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
