import PhoneFieldMenu from '@/components/PhoneFieldMenu.vue'
import SBtn from '@/components/SBtn.vue'

export default {
  title: 'SLON/MENUS & LISTS/phone-field-menu',
  component: PhoneFieldMenu,
  subcomponents: { SBtn }
}

export const Default = {
  render: (args) => ({
    components: { PhoneFieldMenu, SBtn },
    setup() {
      return { args }
    },
    template: `
      <phone-field-menu :phone="args.phone">
        <template #activator="{ props }">
          <s-btn v-bind="props">
            Меню
          </s-btn>
        </template>
      </phone-field-menu>
    `
  }),
  name: 'Приклад',
  args: {
    phone: '+380985777777'
  },
  parameters: {
    //docs: { source: { code: NestedMenuExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultMobile = {
  ...Default,
  name: 'Приклад мобільний',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
