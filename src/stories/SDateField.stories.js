import SDateField from '@/components/SDateField.vue'
import SDateFieldDefault from './examples/SDateField-default.vue?raw'
import SDateFieldMultiple from './examples/SDateField-multiple.vue?raw'
import SDateFieldRange from './examples/SDateField-range.vue?raw'
import SDateAllowedDates from './examples/SDateField-allowedDates.vue?raw'
import SDateFieldMessages from './examples/SDateField-messages.vue?raw'
import {computed, ref} from 'vue'
import { parse, isToday, isYesterday, isTomorrow } from 'date-fns'
import { getWeekdayName } from '@/utils/weekdays.js'

export default {
  title: 'SLON/INPUTS/s-date-field',
  component: SDateField
  //subcomponents: { SBtn, VTextField }
}

export const Default = {
  render: (args) => ({
    components: { SDateField },
    setup() {
      return { args }
    },
    template: `
      <s-date-field v-bind="args"></s-date-field>
    `
  }),
  name: 'Default',
  args: {
    modelValue: undefined,
    quickDates: [
      'day-before-yesterday',
      'yesterday',
      'today',
      'tomorrow',
      'day-after-tomorrow',
      'day-after-after-tomorrow',
      'in-week',
      'in-two-weeks',
      'in-three-weeks',
      'in-month',
      'in-two-months',
      'in-year'
    ]
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    },
    quickDates: {
      control: 'multi-select',
      options: [
        'day-before-yesterday',
        'yesterday',
        'today',
        'tomorrow',
        'day-after-tomorrow',
        'day-after-after-tomorrow',
        'in-week',
        'in-two-weeks',
        'in-three-weeks',
        'in-month',
        'in-two-months',
        'in-year'
      ]
    }
  },
  parameters: {
    docs: { source: { code: SDateFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Default,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const Multiple = {
  ...Default,
  args: {
    modelValue: undefined,
    quickDates: [
      'yesterday',
      'today',
      'tomorrow',
      'today-and-tomorrow',
      'yesterday-and-today',
      'yesterday-to-tomorrow',
      'next-two-days',
      'next-week',
      'next-two-weeks',
      'next-thirty-days',
      'last-two-days',
      'last-week',
      'last-two-weeks',
      'last-month',
      'last-two-months',
      'last-three-months',
      'last-six-months',
      'last-year',
      'previous-two-days',
      'previous-week',
      'previous-two-weeks',
      'previous-month',
      'previous-two-months',
      'previous-three-months',
      'previous-six-months',
      'previous-year'
    ],
    multiple: true
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    },
    quickDates: {
      control: 'multi-select',
      options: [
        'yesterday',
        'today',
        'tomorrow',
        'today-and-tomorrow',
        'yesterday-and-today',
        'yesterday-to-tomorrow',
        'next-two-days',
        'next-week',
        'next-two-weeks',
        'next-thirty-days',
        'last-two-days',
        'last-week',
        'last-two-weeks',
        'last-month',
        'last-two-months',
        'last-three-months',
        'last-six-months',
        'last-year',
        'previous-two-days',
        'previous-week',
        'previous-two-weeks',
        'previous-month',
        'previous-two-months',
        'previous-three-months',
        'previous-six-months',
        'previous-year'
      ]
    }
  },
  parameters: {
    docs: { source: { code: SDateFieldMultiple, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const MultipleMobile = {
  ...Multiple,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const Range = {
  ...Default,
  args: {
    modelValue: undefined,
    quickDates: [
      'yesterday',
      'today',
      'tomorrow',
      'today-and-tomorrow',
      'yesterday-and-today',
      'yesterday-to-tomorrow',
      'next-two-days',
      'next-week',
      'next-two-weeks',
      'next-thirty-days',
      'last-two-days',
      'last-week',
      'last-two-weeks',
      'last-month',
      'last-two-months',
      'last-three-months',
      'last-six-months',
      'last-year',
      'previous-two-days',
      'previous-week',
      'previous-two-weeks',
      'previous-month',
      'previous-two-months',
      'previous-three-months',
      'previous-six-months',
      'previous-year'
    ],
    multiple: 'range',
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    },
    quickDates: {
      control: 'multi-select',
      options: [
        'yesterday',
        'today',
        'tomorrow',
        'today-and-tomorrow',
        'yesterday-and-today',
        'yesterday-to-tomorrow',
        'next-two-days',
        'next-week',
        'next-two-weeks',
        'next-thirty-days',
        'last-two-days',
        'last-week',
        'last-two-weeks',
        'last-month',
        'last-two-months',
        'last-three-months',
        'last-six-months',
        'last-year',
        'previous-two-days',
        'previous-week',
        'previous-two-weeks',
        'previous-month',
        'previous-two-months',
        'previous-three-months',
        'previous-six-months',
        'previous-year'
      ]
    }
  },
  parameters: {
    docs: { source: { code: SDateFieldRange, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const RangeMobile = {
  ...Range,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const AllowedDates = {
  render: (args) => ({
    components: { SDateField },
    setup() {
      return { args }
    },
    template: `
      <s-date-field v-bind="args"></s-date-field>
    `
  }),
  args: {
    modelValue: undefined,
    quickDates: [
      'day-before-yesterday',
      'yesterday',
      'today',
      'tomorrow',
      'day-after-tomorrow',
      'day-after-after-tomorrow',
      'in-week',
      'in-two-weeks',
      'in-three-weeks',
      'in-month',
      'in-two-months',
      'in-year'
    ],
    min: "2024-09-01",
    max: "2025-07-15",
    disabledDates: ['2025-06-09', '2025-06-10'],
    allowedDates: ['2024-12-16', '2024-12-17' , '2024-12-18', '2024-12-19', '2024-12-20', '2024-12-21', '2024-12-22', '2024-12-23', '2025-06-09', '2025-06-10', '2025-06-11', '2025-06-12', '2025-06-13', '2025-06-14', '2025-06-15'],
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    },
    quickDates: {
      control: 'multi-select',
      options: [
        'day-before-yesterday',
        'yesterday',
        'today',
        'tomorrow',
        'day-after-tomorrow',
        'day-after-after-tomorrow',
        'in-week',
        'in-two-weeks',
        'in-three-weeks',
        'in-month',
        'in-two-months',
        'in-year'
      ]
    }
  },
  name: 'Allowed and Disabled Dates',
  parameters: {
    docs: { source: { code: SDateAllowedDates, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Messages = {
  render: (args) => ({
    components: { SDateField },
    setup() {
      const model = ref()
      const message = computed(() => {
        if(!model.value){
          return {
            text: '',
            color: ''
          }
        }
        const date = parse(model.value, 'dd.MM.yyyy', new Date())
        if (isToday(date)) {
          return {
            text: '',
            color: ''
          }
        }
        if (isTomorrow(date)) {
          return {
            text: 'завтра',
            color: 'grey-darken-1'
          }
        }
        if (isYesterday(date)) {
          return {
            text: 'вчора',
            color: 'primary'
          }
        }
        return {
          text: getWeekdayName(date, 'long'),
          color: 'warning'
        }
      })

      return { args, model, message }
    },
    template: `
      <s-date-field v-bind="args" v-model="model">
        <template #details>
          <div class="position-absolute">
            <div class="s-messages-custom">
              <span :class="'text-' + message.color">{{ message.text }}</span>
            </div>
          </div>
        </template>
      </s-date-field>
    `
  }),
  name: 'Messages',
  args: {
    quickDates: [
      'day-before-yesterday',
      'yesterday',
      'today',
      'tomorrow',
      'day-after-tomorrow',
      'day-after-after-tomorrow',
      'in-week',
      'in-two-weeks',
      'in-three-weeks',
      'in-month',
      'in-two-months',
      'in-year'
    ]
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    },
    quickDates: {
      control: 'multi-select',
      options: [
        'day-before-yesterday',
        'yesterday',
        'today',
        'tomorrow',
        'day-after-tomorrow',
        'day-after-after-tomorrow',
        'in-week',
        'in-two-weeks',
        'in-three-weeks',
        'in-month',
        'in-two-months',
        'in-year'
      ]
    }
  },
  parameters: {
    docs: { source: { code: SDateFieldMessages, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}