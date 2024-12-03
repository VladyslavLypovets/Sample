import { VTooltip, VBtn } from 'vuetify/lib/components/index.mjs'
import VTooltipDefault from './examples/VTooltip-default.vue?raw'
import VTooltipHtml from './examples/VTooltip-html.vue?raw'
import VTooltipFast from './examples/VTooltip-fast.vue?raw'

export default {
  title: 'SLON/WRAPPERS/v-tooltip',
  component: VTooltip,
  subcomponents: { VBtn }
}

export const Default = {
  render: (args) => ({
    components: { VTooltip, VBtn },
    setup() {
      return { args }
    },
    template: `
        <s-btn2 id="regular" prepend-icon="mdi-cursor-default-outline">
          З звичайним текстом
          <v-tooltip activator="#regular" :location="args.location"
            >Підказка звичайний текст</v-tooltip
          >
        </s-btn2>
      `
  }),
  name: 'Default',
  argTypes: {
    location: {
      control: 'select',
      options: ['center', 'bottom', 'top', 'right', 'left']
    }
  },
  args: {
    'open-delay': 3000,
     location: 'top'
  },
  parameters: {
    docs: { source: { code: VTooltipDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  },
}

export const Html = {
  render: (args) => ({
    components: { VTooltip, VBtn },
    setup() {
      return { args }
    },
    template: `
        <s-btn2 id="html" prepend-icon="mdi-code-block-tags">
          З HTML розміткою
          <v-tooltip activator="#html" :location="args.location">
            <div class="pa-2">
              Підказка з <strong>html розміткою</strong>
              <ul class="pl-4">
                <li>щось з емодзі 🐘😃💁</li>
                <li><strong>щось жирне</strong></li>
                <li><em>щось нахилено</em></li>
                <li><strike>щось закреслено</strike></li>
                <li><span class="text-red">щось</span> <span class="text-green">кольорове</span></li>
              </ul>
            </div>
          </v-tooltip>
        </s-btn2>
      `
  }),
  name: 'Html',
  argTypes: {
    location: {
      control: 'select',
      options: ['center', 'bottom', 'top', 'right', 'left']
    }
  },
  args: {
    'open-delay': 3000,
     location: 'top'
  },
  parameters: {
    docs: { source: { code: VTooltipHtml, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  },
}

export const Fast = {
  render: (args) => ({
    components: { VTooltip, VBtn },
    setup() {
      return { args }
    },
    template: `
        <s-btn2 id="speed" prepend-icon="mdi-flash-outline">
          Швидка підказка
          <v-tooltip activator="#speed" :location="args.location" open-delay="0"
            >Підказка без затримки</v-tooltip
          >
        </s-btn2>
      `
  }),
  name: 'Fast',
  argTypes: {
    location: {
      control: 'select',
      options: ['center', 'bottom', 'top', 'right', 'left']
    }
  },
  args: {
    'open-delay': 3000,
     location: 'top'
  },
  parameters: {
    docs: { source: { code: VTooltipFast, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  },
}

