import { VIcon } from 'vuetify/lib/components/index.mjs'
import TimeAgoCode from './examples/TimeAgo.vue?raw'
import { timeAgo } from '@/utils/timeAgo';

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
      <div class="d-flex flex-column"> 
        <div>
          <span class="mr-4 opacity-60">14.10.2024 09:55</span>
          <span>${timeAgo('2024-10-14T09:55:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">14.10.2024 09:45</span>
          <span>${timeAgo('2024-10-14T09:45:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">14.10.2024 09:25</span>
          <span>${timeAgo('2024-10-14T09:25:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">14.10.2024 09:10</span>
          <span>${timeAgo('2024-10-14T09:10:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">14.10.2024 08:00</span>
          <span>${timeAgo('2024-10-14T08:00:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">14.10.2024 00:00</span>
          <span>${timeAgo('2024-10-14T00:00:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">13.10.2024 12:00</span>
          <span>${timeAgo('2024-10-13T12:00:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">09.10.2024 12:00</span>
          <span>${timeAgo('2024-10-13T12:00:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">25.09.2024 12:00</span>
          <span>${timeAgo('2024-09-25T12:00:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">30.08.2024 12:00</span>
          <span>${timeAgo('2024-08-30T12:00:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">17.04.2024 12:00</span>
          <span>${timeAgo('2024-04-17T12:00:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">09.09.2023 12:00</span>
          <span>${timeAgo('2023-09-09T12:00:00')}</span>
        </div>
        <div>
          <span class="mr-4 opacity-60">09.09.2022 12:00</span>
          <span>${timeAgo('2022-09-09T12:00:00')}</span>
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