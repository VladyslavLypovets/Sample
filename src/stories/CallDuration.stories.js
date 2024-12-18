import { VIcon } from 'vuetify/lib/components/index.mjs'
import CallDurationCode from './examples/CallDuration.vue?raw'

export default {
  title: 'SLON/FUNCTIONS/callDuration',
  component: VIcon,
  subcomponents: { }
}

export const Example = {
  render: (args) => ({
    components: { VIcon },
    setup() {
      return { args }
    },
    template: `
      <div class="d-flex flex-column opacity-60"> 
        <div>
          <span class="pr-8">45мск</span>
          <span>45сек.</span>
        </div>
        <div>
          <span class="pr-8">120мск</span>
          <span>~2хв.</span>
        </div>
        <div>
          <span class="pr-8">7200мск</span>
          <span>~2год.</span>
        </div>
        <div>
          <span class="pr-8">90000мск</span>
          <span>~1дн.</span>
        </div>
      </div>
    `
  }),
  name: 'Example',
  parameters: {
    docs: { source: { code: CallDurationCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
