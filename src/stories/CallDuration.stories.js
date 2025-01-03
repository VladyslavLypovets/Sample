import { VIcon, VRow, VCol } from 'vuetify/lib/components/index.mjs'
import CallDurationCode from './examples/CallDuration.vue?raw'
import { callDuration } from '@/utils/callDuration'

export default {
  title: 'SLON/FUNCTIONS/callDuration',
  component: VIcon,
  subcomponents: { }
}

export const Example = {
  render: (args) => ({
    components: { VIcon, VRow, VCol },
    setup() {
      return { args }
    },
    template: `
      <VRow>
        <VCol
          sm="2"
        >
          <span class="opacity-60">45000мск</span>
        </VCol>
        <VCol
          sm="4"
        >
          <span>${callDuration(45000)}</span>
        </VCol>
      </VRow>
      <VRow>
        <VCol
          sm="2"
        >
          <span class="opacity-60">120000мск</span>
        </VCol>
        <VCol
          sm="4"
        >
          <span>${callDuration(120000)}</span>
        </VCol>
      </VRow>
      <VRow>
        <VCol
          sm="2"
        >
          <span class="opacity-60">7200000мск</span>
        </VCol>
        <VCol
          sm="4"
        >
          <span>${callDuration(7200000)}</span>
        </VCol>
      </VRow>
      <VRow>
        <VCol
          sm="2"
        >
          <span class="opacity-60">90000000мск</span>
        </VCol>
        <VCol
          sm="4"
        >
          <span>${callDuration(90000000)}</span>
        </VCol>
      </VRow>
    `
  }),
  name: 'Example',
  parameters: {
    docs: { source: { code: CallDurationCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}