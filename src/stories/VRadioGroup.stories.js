import { VRadioGroup, VRadio } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON BLUEPRINT/Form Inputs & Controls/VRadioGroup',
  component: VRadioGroup,
  subcomponents: VRadio,
  argTypes: {
    'model-value': {
      type: 'select',
      options: ['a', 'b', 'c', 'g']
    }
  }
}

export const Default = {
  render: (args) => ({
    components: { VRadioGroup, VRadio },
    setup() {
      return { args }
    },
    template: `
        <v-radio-group v-bind="args">
          <v-radio label="Варіант А" value="a" />
          <v-radio label="Варіант Б" value="b" />
          <v-radio label="Варіант В" value="c" />
          <v-radio label="Варіант Г" value="g" />
        </v-radio-group>
      `
  }),
  name: 'Активна РадіоГрупа',
  args: {
    'model-value': 'a',
  },
  tags: ['autodocs'],
}

export const Disabled = {
  render: (args) => ({
    components: { VRadioGroup, VRadio },
    setup() {
      return { args }
    },
    template: `
        <v-radio-group v-bind="args">
          <v-radio label="Варіант А" value="a" />
          <v-radio label="Варіант Б" value="b" />
          <v-radio label="Варіант В" value="c" />
          <v-radio label="Варіант Г" value="g" />
        </v-radio-group>
      `
  }),
  name: 'Неактивна РадіоГрупа',
  args: {
    'model-value': 'a',
    disabled: true
  },
  tags: ['autodocs'],
}

export const Readonly = {
  render: (args) => ({
    components: { VRadioGroup, VRadio },
    setup() {
      return { args }
    },
    template: `
        <v-radio-group v-bind="args">
          <v-radio label="Варіант А" value="a" />
          <v-radio label="Варіант Б" value="b" />
          <v-radio label="Варіант В" value="c" />
          <v-radio label="Варіант Г" value="g" />
        </v-radio-group>
      `
  }),
  name: 'Тільки читання',
  args: {
    'model-value': 'b',
    readonly: true
  },
  tags: ['autodocs'],
}

export const Custom = {
  render: (args) => ({
    components: { VRadioGroup, VRadio },
    setup() {
      return { args }
    },
    template: `
        <v-radio-group v-bind="args">
          <v-radio label="Варіант А" value="a" />
          <v-radio label="Варіант Б" value="b" />
          <v-radio label="Варіант В" value="c" disabled />
          <v-radio label="Варіант Г" value="g" disabled />
        </v-radio-group>
      `
  }),
  name: 'Активна Група з Певними Виключеннями',
  args: {
    'model-value': 'b',
  },
  tags: ['autodocs'],
}

