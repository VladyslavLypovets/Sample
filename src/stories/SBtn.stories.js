import SBtn from '@/components/SBtn.vue'
import { VToolbar, VDivider, VTooltip } from 'vuetify/lib/components/index.mjs'
import SBtnDefaultIconText from './examples/SBtn-default-icon-text.vue?raw'
import SBtnDefaultText from './examples/SBtn-default-text.vue?raw'
import SBtnDefaultIcon from './examples/SBtn-default-icon.vue?raw'
import SBtnFilledIconText from './examples/SBtn-filled-icon-text.vue?raw'
import SBtnFilledText from './examples/SBtn-filled-text.vue?raw'
import SBtnFilledIcon from './examples/SBtn-filled-icon.vue?raw'
import SBtnActionBtn from './examples/SBtn-action-btn.vue?raw'
import SBtnActionAutoHeight from './examples/SBtn-action-auto-height.vue?raw'
import SBtnActionTooltip from './examples/SBtn-action-tooltip.vue?raw'

export default {
  title: 'SLON/BUTTONS/s-btn',
  component: SBtn
}

export const DefaultIconText = {
  render: (args) => ({
    components: { SBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn v-bind="args">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="primary">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="success">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="warning">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="error">{{args.default}}</s-btn>
      </div>
    `
  }),
  name: 'Default (text & icon)',
  args: {
    default: 'Кнопка з іконкою',
    prependIcon: 'mdi-elephant'
  },
  parameters: {
    docs: { source: { code: SBtnDefaultIconText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultText = {
  render: (args) => ({
    components: { SBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn v-bind="args">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="primary">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="success">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="warning">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="error">{{args.default}}</s-btn>
      </div>
    `
  }),
  name: 'Default (text)',
  args: {
    default: 'Текстова кнопка'
  },
  parameters: {
    docs: { source: { code: SBtnDefaultText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultIcon = {
  render: (args) => ({
    components: { SBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn v-bind="args">{{args.default}}</s-btn>
        <s-btn :icon="args.icon" color="primary">{{args.default}}</s-btn>
        <s-btn :icon="args.icon" color="success">{{args.default}}</s-btn>
        <s-btn :icon="args.icon" color="warning">{{args.default}}</s-btn>
        <s-btn :icon="args.icon" color="error">{{args.default}}</s-btn>
      </div>
    `
  }),
  name: 'Default (icon)',
  args: {
    icon: 'mdi-elephant'
  },
  parameters: {
    docs: { source: { code: SBtnDefaultIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const FilledIconText = {
  render: (args) => ({
    components: { SBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn v-bind="args">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="success" filled>{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="warning" filled>{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="error" filled>{{args.default}}</s-btn>
      </div>
    `
  }),
  name: 'Filled (text & icon)',
  args: {
    default: 'Кнопка з іконкою',
    prependIcon: 'mdi-elephant',
    filled: true
  },
  parameters: {
    docs: { source: { code: SBtnFilledIconText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const FilledText = {
  render: (args) => ({
    components: { SBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn v-bind="args">{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="success" filled>{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="warning" filled>{{args.default}}</s-btn>
        <s-btn :prependIcon="args.prependIcon" color="error" filled>{{args.default}}</s-btn>
      </div>
    `
  }),
  name: 'Filled (text)',
  args: {
    default: 'Кнопка текстова',
    filled: true
  },
  parameters: {
    docs: { source: { code: SBtnFilledText, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const FilledIcon = {
  render: (args) => ({
    components: { SBtn },
    setup() {
      return { args }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">
        <s-btn v-bind="args">{{args.default}}</s-btn>
        <s-btn :icon="args.icon" color="success" filled>{{args.default}}</s-btn>
        <s-btn :icon="args.icon" color="warning" filled>{{args.default}}</s-btn>
        <s-btn :icon="args.icon" color="error" filled>{{args.default}}</s-btn>
      </div>
    `
  }),
  name: 'Filled (icon)',
  args: {
    icon: 'mdi-elephant',
    filled: true
  },
  parameters: {
    docs: { source: { code: SBtnFilledIcon, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ActionBtn = {
  render: (args) => ({
    components: { SBtn, VTooltip },
    setup() {
      return { args }
    },
    template: `
      <s-btn v-bind="args" />
      <s-btn class="ml-2" :icon="args.icon" color="success" action />
      <s-btn class="ml-2" :icon="args.icon" color="warning" action />
      <s-btn class="ml-2" :icon="args.icon" color="error" action />
    `
  }),
  name: 'Action кнопка',
  args: {
    icon: 'mdi-elephant',
    action: true
  },
  parameters: {
    docs: { source: { code: SBtnActionBtn, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ActionBtnAutoheight = {
  render: (args) => ({
    components: { SBtn, VToolbar, VDivider, VTooltip },
    setup() {
      return { args }
    },
    template: `
      <v-toolbar title="SLON App" height="72" elevation="4" color="rgba(var(--v-theme-surface), var(--v-high-emphasis-opacity))">
        <v-divider vertical />
        <s-btn v-bind="args">
          <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
        </s-btn>
        <v-divider vertical />
        <s-btn :icon="args.icon" action :auto-height="args.autoHeight">
          <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
        </s-btn>
        <v-divider vertical />
        <s-btn :icon="args.icon" action :auto-height="args.autoHeight">
          <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
        </s-btn>
        <v-divider vertical />
        <s-btn class="mr-0" :icon="args.icon" action :auto-height="args.autoHeight">
          <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
        </s-btn>
      </v-toolbar>
    `
  }),
  name: 'Приклад Action autoHeight',
  args: {
    icon: 'mdi-elephant',
    action: true,
    autoHeight: true
  },
  parameters: {
    docs: { source: { code: SBtnActionAutoHeight, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ActionBtnTooltip = {
  render: (args) => ({
    components: { SBtn, VTooltip },
    setup() {
      return { args }
    },
    template: `
      <s-btn v-bind="args">
        <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
      </s-btn>
      <s-btn class="ml-2" :icon="args.icon" color="success" action>
        <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
      </s-btn>
      <s-btn class="ml-2" :icon="args.icon" color="warning" action>
        <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
      </s-btn>
      <s-btn class="ml-2" :icon="args.icon" color="error" action>
        <v-tooltip activator="parent">ПРИКЛАД TOOLTIP</v-tooltip>
      </s-btn>
    `
  }),
  name: 'Приклад Action Tooltip',
  args: {
    icon: 'mdi-elephant',
    action: true
  },
  parameters: {
    docs: { source: { code: SBtnActionTooltip, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
