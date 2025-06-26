import LanguageSwitch from "@/components/LanguageSwitch.vue"
import LanguageSwitchCode from './examples/LanguageSwitch.vue?raw'

export default {
  title: 'SLON/CONTROLS/language-switch',
  component: LanguageSwitch,
}

export const Default = {
  render: (args) => ({
    components: { LanguageSwitch },
    setup() {
      return { ua: args.ua, ru: args.ru, color: args.color, model: args.model }
    },
    template: `
        <language-switch :ua="ua" :ru="ru" :color="color" v-mode="model" />
      `
  }),
  name: 'Desktop',
  args: {
    ua: "Повідомлення українською мовою",
    ru: "Сообщение на русском языке",
    model: true
    //color: "rgb(255,255,255)",
  },
  parameters: {
    docs: { source: { code: LanguageSwitchCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  },
}

export const DefaultMobile = {
  ...Default,
  name: 'Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  },
  tags: ['!autodocs'],
}