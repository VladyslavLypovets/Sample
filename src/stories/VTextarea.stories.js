import { VTextarea } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON BLUEPRINT/Form Inputs & Controls/VTextarea',
  component: VTextarea,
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
    },
    rows: {
      type: 'number'
    },
    prefix: {
      type: 'string'
    }
  }
  // tags: ['autodocs'],
}

export const Default = {
  render: (args) => ({
    components: { VTextarea },
    setup() {
      return { args }
    },
    template: `
        <v-textarea v-bind="args">
        </v-textarea>
      `
  }),
  name: 'По замовчуванню',
  args: {
    modelValue: '',
    label: 'Багаторядкове поле вводу',
    color: 'primary',
    'auto-grow': false,
    rows: 5,
    'no-resize': false,
    'max-width': 480,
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
    placeholder: '',
    'persistent-placeholder': false,
    hint: '',
    'persistent-hint': false,
    'hide-details': false,
    messages: '',
    loading: false,
    'single-line': false,
    'prefix': undefined
  }
}

export const Counter = {
  name: 'Лічильник',
  args: {
    ...Default.args,
    autofocus: true,
    counter: true,
    modelValue: "Підрахунок кількості символів"
  }
}

export const Clearable = {
  name: 'Очищення',
  args: {
    ...Default.args,
    autofocus: true,
    clearable: true,
    modelValue: "Це повідомлення можна видалити"
  }
}