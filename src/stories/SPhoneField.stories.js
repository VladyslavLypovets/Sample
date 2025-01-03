import SPhoneField from '@/components/SPhoneField.vue'
import SPhoneFieldDefault from './examples/SPhoneField-default.vue?raw'
import SPhoneFieldShort from './examples/SPhoneField-short.vue?raw'

export default {
  title: 'SLON/INPUTS/s-phone-field',
  component: SPhoneField,
  argTypes: {
    width: {
      type: 'string'
    }
  }
}

export const Desktop = {
  render: (args) => ({
    components: { SPhoneField },
    setup() {
      return { args }
    },
    template: `
        <s-phone-field v-bind="args"> </s-phone-field>
      `
  }),
  name: 'Desktop',
  args: {
    modelValue: '+38098577777',
    label: 'Телефон',
    width: '',
    clipboard: true,
    clearable: true,
    disabled: false,
    readonly: false
  },
  parameters: {
    docs: { source: { code: SPhoneFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  name: 'Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

/** Вигляд без іконок та з мінімальною шириною */
export const Short = {
  name: 'Short',
  args: {
    ...Desktop.args,
    clipboard: false,
    clearable: false
  },
  parameters: {
    docs: { source: { code: SPhoneFieldShort, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

/** Вигляд без іконок та з мінімальною шириною для мобілки */
export const ShortMobile = {
  ...Short.args,
  name: 'ShortMobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
