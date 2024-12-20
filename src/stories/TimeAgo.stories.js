import { VIcon } from 'vuetify/lib/components/index.mjs'
import TimeAgoCode from './examples/TimeAgo.vue?raw'

export default {
  title: 'SLON/FUNCTIONS/timeAgo',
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
          <span class="mr-4">14.10.2024 09:55</span>
          <span>щойно</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 09:45</span>
          <span>~10хв.тому</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 09:25</span>
          <span>~30хв.тому</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 09:10</span>
          <span>~50хв.тому</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 08:00</span>
          <span>~2год.тому</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 00:00</span>
          <span>~10год.тому</span>
        </div>
        <div>
          <span class="mr-4">13.10.2024 12:00</span>
          <span>вчора</span>
        </div>
        <div>
          <span class="mr-4">09.10.2024 12:00</span>
          <span>5дн.тому</span>
        </div>
        <div>
          <span class="mr-4">25.09.2024 12:00</span>
          <span>20дн.тому</span>
        </div>
        <div>
          <span class="mr-4">30.08.2024 12:00</span>
          <span>~1міс.тому</span>
        </div>
        <div>
          <span class="mr-4">17.04.2024 12:00</span>
          <span>~6міс.тому</span>
        </div>
        <div>
          <span class="mr-4">09.09.2023 12:00</span>
          <span>~1р.тому</span>
        </div>
        <div>
          <span class="mr-4">09.09.2022 12:00</span>
          <span>~2р.тому</span>
        </div>
      </div>
    `
  }),
  name: 'Example',
  parameters: {
    docs: { source: { code: TimeAgoCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
