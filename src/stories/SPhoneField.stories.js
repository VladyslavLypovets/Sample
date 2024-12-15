import SPhoneField from '@/components/SPhoneField.vue'

export default {
  title: 'SLON/INPUTS/s-phone-field',
  component: SPhoneField,
  argTypes: {
    width: {
      type: 'string'
    }
  },
}

export const Desktop = {
  render: (args) => ({
    components: { SPhoneField },
    setup() {
      return { args }
    },
    template: `
        <s-phone-field v-bind="args">
        </s-phone-field>
      `
  }),
  name: 'Desktop',
  args: {
    modelValue: '+380985777777',
    label: 'Телефон',
    width: '',
    clipboard: true,
    clearable: true,
    disabled: false,
    readonly: false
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