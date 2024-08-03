import SPhoneField from "@/components/SPhoneField.vue";

export default {
  title: 'SLON BLUEPRINT/Form Inputs & Controls/SPhoneField',
  component: SPhoneField,
  argTypes: {
    width: {
      type: 'string'
    }
  },
  tags: ['autodocs'],
}

export const Default = {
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
  name: 'По замовчуванню',
  args: {
    modelValue: '',
    label: 'Телефон',
    color: 'primary',
    width: '',
    density: 'default',
    clipboard: true,
    clearable: true,
    disabled: false,
    readonly: false,
  }
}

/** Вигляд без іконок та з мінімальною шириною */
export const Short = {
  name: 'Компактний',
  args: {
    ...Default.args,
    clipboard: false,
    clearable: false
  }
}

export const Filled = {
  name: 'Заповнене поле',
  args: {
    ...Default.args,
    modelValue: '+380987775588'
  }
}