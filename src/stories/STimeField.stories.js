import STimeField from '@/components/STimeField.vue'
import STimeFieldCode from './examples/STimeField-default.vue?raw'
import STimeFieldAllowedTimeCode from './examples/STimeField-allowedTime.vue?raw'
import STimeFieldMessagesCode from './examples/STimeField-messages.vue?raw'
import {computed, ref} from 'vue'

export default {
  title: 'SLON/INPUTS/s-time-field',
  component: STimeField
}

export const Desktop = {
  render: (args) => ({
    components: { STimeField },
    setup() {
      return { args }
    },
    template: `
      <s-time-field v-bind="args"></s-time-field>
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: undefined
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    }
  },
  parameters: {
    docs: { source: { code: STimeFieldCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const AllowedTime = {
  render: (args) => ({
    components: { STimeField },
    setup() {
      function allowedHours(hour) {
        const allowed = [3, 5, 9, 17, 18, 19, 20, 21, 22, 23];

        return allowed.includes(hour)
      }

      function allowedMinutes(minutes) {
        const allowed = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

        return allowed.includes(minutes)
      }
      return { args, allowedMinutes, allowedHours }
    },
    template: `
      <s-time-field v-bind="args" :allowedHours="allowedHours" :allowedMinutes="allowedMinutes"></s-time-field>
    `
  }),
  name: 'AllowedTime',
  args: {
    modelValue: undefined,
    min: '09:00',
    max: '22:30'
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    }
  },
  parameters: {
    docs: { source: { code: STimeFieldAllowedTimeCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Messages = {
  render: (args) => ({
    components: { STimeField },
    setup() {
      const model = ref()
      const message = computed(() => {
        if(!model.value) {
          return {}
        }
        const hour = +model.value.split(':')[0]
        if (hour < 8) {
          return {
            text: 'рано',
            color: 'grey-darken-1',
          }
        }
        if (hour >= 12 && hour < 14) {
          return {
            text: 'перерва',
            color: 'warning',
          }
        }
        if (hour >= 19) {
          return {
            text: 'пізно',
            color: 'error',
          }
        }
        return {}
      })
      return { args, message, model }
    },
    template: `
      <s-time-field v-bind="args" v-model="model">
        <template #details>
          <div class="position-absolute">
            <div class="s-messages-custom">
              <span :class="'text-' + message.color">{{ message.text }}</span>
            </div>
          </div>
        </template>
      </s-time-field>
    `
  }),
  name: 'Messages',
  args: {
    messages: true
  },
  argTypes: {
    modelValue: {
      type: 'text',
      control: 'text'
    }
  },
  parameters: {
    docs: { source: { code: STimeFieldMessagesCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}