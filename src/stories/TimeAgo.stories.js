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
          <span>щойно (5 хвилин тому)</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 09:45</span>
          <span>~10хв.тому (15 хвилин тому)</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 09:25</span>
          <span>~30хв.тому (35 хвилин тому)</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 09:10</span>
          <span>~50хв.тому (50 хвилин тому)</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 08:00</span>
          <span>~2год.тому (2 години тому)</span>
        </div>
        <div>
          <span class="mr-4">14.10.2024 00:00</span>
          <span>~10год.тому (10 годин тому)</span>
        </div>
        <div>
          <span class="mr-4">13.10.2024 12:00</span>
          <span>вчора (1 день тому)</span>
        </div>
        <div>
          <span class="mr-4">09.10.2024 12:00</span>
          <span>5дн.тому (5 днів тому)</span>
        </div>
        <div>
          <span class="mr-4">25.09.2024 12:00</span>
          <span>20дн.тому (20 днів тому)</span>
        </div>
        <div>
          <span class="mr-4">30.08.2024 12:00</span>
          <span>~1міс.тому (1 місяць тому)</span>
        </div>
        <div>
          <span class="mr-4">17.04.2024 12:00</span>
          <span>~6міс.тому (6 місяців тому)</span>
        </div>
        <div>
          <span class="mr-4">09.09.2023 12:00</span>
          <span>~1р.тому (1 рік тому)</span>
        </div>
        <div>
          <span class="mr-4">09.09.2022 12:00</span>
          <span>~2р.тому (2 роки тому)</span>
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
