import { VTooltip } from 'vuetify/lib/components/index.mjs'
import SBtn from '@/components/SBtn.vue'
import VTooltipExample from './examples/VTooltip.vue?raw'

export default {
  title: 'SLON/WRAPPERS/v-tooltip',
  component: VTooltip,
  subcomponents: { SBtn }
}

export const Default = {
  render: (args) => ({
    components: { VTooltip, SBtn },
    setup() {
      return { args }
    },
    template: `
        <s-btn id="regular" prepend-icon="mdi-cursor-default-outline">
          З звичайним текстом
          <v-tooltip activator="#regular" :location="args.location"
            >Підказка звичайний текст</v-tooltip
          >
        </s-btn>

        <s-btn id="html" prepend-icon="mdi-code-block-tags">
          З HTML розміткою
          <v-tooltip activator="#html" :location="args.location">
            <div class="pa-2">
              Підказка з <strong>html розміткою</strong>
              <ul class="pl-4">
                <li>щось з емодзі 🐘😃💁</li>
                <li><strong>щось акцентоване</strong></li>
                <li><em>щось акцентоване</em></li>
                <li><strike>щось закреслено</strike></li>
                <li><span class="text-red">щось</span> <span class="text-green">кольорове</span></li>
              </ul>
            </div>
          </v-tooltip>
        </s-btn>

        <s-btn id="speed" prepend-icon="mdi-flash-outline">
          Швидка підказка
          <v-tooltip activator="#speed" :location="args.location" open-delay="0"
            >Підказка без затримки</v-tooltip
          >
        </s-btn>
      `
  }),
  name: 'По замовчуванню',
  argTypes: {
    location: {
      control: 'select',
      options: ['center', 'bottom', 'top', 'right', 'left']
    }
  },
  args: {
    'open-delay': 3000,
    location: 'end'
  },
  parameters: {
    docs: { source: { code: VTooltipExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  },
}
