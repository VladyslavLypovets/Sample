import VBtnFilled from "@/components/VBtnFilled.vue"
import VBtnFilledIconText from "./examples/VBtnFilled-icon-text.vue?raw"
import VBtnFilledOnlyText from "./examples/VBtnFilled-only-text.vue?raw"
import VBtnFilledIcon from "./examples/VBtnFilled-icon.vue?raw"

export default {
  title: 'SLON/Buttons/v-btn-filled',
  component: VBtnFilled
}

export const IconText = {
  render: (args) => ({
    components: { VBtnFilled },
    setup() {
      return { args }
    },
    template: `
      <v-btn-filled v-bind="args">{{args.default}}</v-btn-filled>
      <v-btn-filled class="ml-2" :prependIcon="args.prependIcon" color="primary">{{args.default}}</v-btn-filled>
      <v-btn-filled class="ml-2" :prependIcon="args.prependIcon" color="success">{{args.default}}</v-btn-filled>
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
    docs: { source: { code: VBtnFilledIconText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const OnlyText = {
  render: (args) => ({
    components: { VBtnFilled },
    setup() {
      return { args }
    },
    template: `
      <v-btn-filled v-bind="args">{{args.default}}</v-btn-filled>
      <v-btn-filled class="ml-2" color="primary">{{args.default}}</v-btn-filled>
      <v-btn-filled class="ml-2" color="success">{{args.default}}</v-btn-filled>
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
    docs: { source: { code: VBtnFilledOnlyText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const OnlyIcon = {
  render: (args) => ({
    components: { VBtnFilled },
    setup() {
      return { args }
    },
    template: `
      <v-btn-filled v-bind="args" />
      <v-btn-filled class="ml-2" v-bind="args" color="primary" />
      <v-btn-filled class="ml-2" v-bind="args" color="success" />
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
    docs: { source: { code: VBtnFilledIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}