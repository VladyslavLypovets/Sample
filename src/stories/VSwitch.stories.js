import { VSwitch } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON BLUEPRINT/Form Inputs & Controls/VSwitch',
  component: VSwitch
}

export const Default = {
  render: (args) => ({
    components: { VSwitch },
    setup() {
      return { args }
    },
    template: `
        <v-switch v-bind="args">
        </v-switch>
      `
  }),
  name: 'Вимкнений',
  args: {
    'model-value': false,
    label: 'Вимкнений'
  },
}

export const Checked = {
  name: 'Увімкнений',
  args: {
    'model-value': true,
    label: 'Увімкнений'
  },
  tags: ['autodocs'],
}

export const Disabled = {
  name: 'Неактивний Вимкнений',
  args: {
    'model-value': false,
    label: 'Неактивний Вимкнений',
    disabled: true
  },
  tags: ['autodocs'],
}

export const Enabled = {
  name: 'Неактивний Увімкнений',
  args: {
    'model-value': true,
    label: 'Неактивний Увімкнений',
    disabled: true
  },
  tags: ['autodocs'],
}

export const Indeterminate = {
  name: 'Невизначений',
  args: {
    indeterminate: true
  },
  tags: ['autodocs'],
}