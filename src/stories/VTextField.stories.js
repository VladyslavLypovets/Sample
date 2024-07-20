import { VTextField } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON BLUEPRINT/Form Inputs & Controls/VTextField',
  component: VTextField,
  argTypes: {
    density: {
      type: 'select',
      options: ['default', 'comfortable', 'compact']
    },
    type: {
      type: 'select',
      options: ['text', 'email', 'password']
    },
    width: {
      type: 'string'
    }
  }
  // tags: ['autodocs'],
}

export const Default = {
  render: (args) => ({
    components: { VTextField },
    setup() {
      return { args }
    },
    template: `
        <v-text-field v-bind="args">
        </v-text-field>
      `
  }),
  name: 'По замовчуванню',
  args: {
    modelValue: '',
    label: 'Поле вводу',
    color: 'primary',
    'max-width': 320,
    width: '',
    'append-icon': '',
    'append-inner-icon': '',
    'prepend-icon': '',
    'prepend-inner-icon': '',
    counter: false,
    clearable: false,
    density: 'default',
    disabled: false,
    readonly: false,
    type: 'text',
    placeholder: ''
  }
}
