import SLeadNameField from '@/components/SLeadNameField.vue'
import SLeadNameFieldExample from './examples/SLeadNameFieldExample.vue?raw'

export default {
  title: 'SLON/INPUTS/s-lead-name-field',
  component: SLeadNameField
}

export const Desktop = {
  render: (args) => ({
    components: { SLeadNameField },
    setup() {
      return { args }
    },
    template: `
      <s-lead-name-field v-bind="args" />
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: 'Прб ЗЕЛЕНСЬКИЙ ВОЛОДИМИР Олександрович ПрезиДент',
    label: 'МОЖЛИВЕ ІМ’Я',
    maxLength: 60,
    hint: 'підпишіть: прізвище, ім\'я, по батькові, компанія',
    autoFormat: true,
    skipWords: [
      "клн", "прб", "пср", "рз", "бух", "увага", "тхн", "тхн.",
      "зав", "сип", "збв", "фем", "стн",    "мтл", "пил", "фібра",
      "оплбк", "пстч", "вод", "вод2", "вод3", "грж", "грж2",
      "водстж", "водчж", "слон", "слон.", "слон..", "стж", "зпч", "рмн", "пслг", "прд"
    ]
  },
  parameters: {
    docs: { source: { code: SLeadNameFieldExample, format: true, language: 'html' } },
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
