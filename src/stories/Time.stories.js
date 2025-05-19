import { VIcon, VRow, VCol } from 'vuetify/lib/components/index.mjs'
import TimeAgoCode from './examples/TimeAgo.vue?raw'
import CallDurationCode from './examples/CallDuration.vue?raw'
import { timeAgo, callDuration } from '@/utils/time';
import { format } from 'date-fns'

export default {
  title: 'SLON/FUNCTIONS/time',
  component: VIcon,
  subcomponents: { }
}

const dateFormat = 'yyyy.MM.dd HH:mm'
const sec = 1000;
const min = sec * 60;
const hour = min * 60;
const day = hour * 24;
const month = day * 31;
const year = month * 12;


export const TimeAgoExample = {
  render: (args) => ({
    components: { VIcon },
    setup() {
      const times = [
        {
          label: format(new Date(), dateFormat),
          timeAgo: timeAgo(new Date())
        },
        {
          label: format(new Date() - 10 * min, dateFormat),
          timeAgo: timeAgo(new Date() - 10 * min)
        },
        {
          label: format(new Date() - 30 * min, dateFormat),
          timeAgo: timeAgo(new Date() - 30 * min)
        },
        {
          label: format(new Date() - 2 * hour, dateFormat),
          timeAgo: timeAgo(new Date() - 2 * hour)
        },
        {
          label: format(new Date() - 10 * hour, dateFormat),
          timeAgo: timeAgo(new Date() - 10 * hour)
        },
                {
          label: format(new Date() - 20 * hour, dateFormat),
          timeAgo: timeAgo(new Date() - 20 * hour)
        },
        {
          label: format(new Date() - day, dateFormat),
          timeAgo: timeAgo(new Date() - day)
        },
        {
          label: format(new Date() - 5 * day, dateFormat),
          timeAgo: timeAgo(new Date() - 5 * day)
        },
        {
          label: format(new Date() - 20 * day, dateFormat),
          timeAgo: timeAgo(new Date() - 20 * day)
        },
        {
          label: format(new Date() - month, dateFormat),
          timeAgo: timeAgo(new Date() - month)
        },
        {
          label: format(new Date() - 6 * month, dateFormat),
          timeAgo: timeAgo(new Date() - 6 * month)
        },
        {
          label: format(new Date() - year, dateFormat),
          timeAgo: timeAgo(new Date() - year)
        },
        {
          label: format(new Date() - 2 * year, dateFormat),
          timeAgo: timeAgo(new Date() - 2 * year)
        },
      ];
      return { args, times }
    },
    template: `
      <div class="d-flex flex-column"> 
        <div v-for="(time, index) in times" :key="index">
          <span class="mr-4 opacity-60">{{ time.label }}</span>
          <span>{{ time.timeAgo }}</span>
        </div>
      </div>
    `
  }),
  name: 'timeAgo',
  parameters: {
    docs: { source: { code: TimeAgoCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}


export const CallDurationExample = {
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
  name: 'callDuration',
  parameters: {
    docs: { source: { code: CallDurationCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}