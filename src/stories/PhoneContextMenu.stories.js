import PhoneContextMenu from "@/components/PhoneContextMenu.vue"
import PhoneContextMenuCode from "./examples/PhoneContextMenu.vue?raw"
import { VIcon, VListItem, VListItemTitle } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/MENUS & LISTS/phone-context-menu',
  component: PhoneContextMenu,
  subcomponents: {VIcon, VListItem, VListItemTitle}
}

export const Desktop = {
  render: (args) => ({
    components: { PhoneContextMenu, VIcon, VListItem, VListItemTitle },
    setup() {
      return { args }
    },
    template: `
      <phone-context-menu :phone="args.modelValue">
        <template #activator="{ props }">
          <v-icon v-bind="props">mdi-phone</v-icon>
        </template>
        <template #top-items="{props: {phone} }">
          <v-list-item>
            <template v-slot:prepend>
              <v-icon size="32" icon="mdi-numeric-1-box-outline"></v-icon>
            </template>
            <v-list-item-title> Тайтл 1 {{phone}} </v-list-item-title>
          </v-list-item>
        </template>
        <template #top-items-mobile="{props: {phone} }">
          <v-list-item>
            <template v-slot:prepend>
              <v-icon size="32" icon="mdi-numeric-1-box-outline"></v-icon>
            </template>
            <v-list-item-title> Тайтл 1 {{phone}} </v-list-item-title>
          </v-list-item>
        </template>
        <template #bottom-items="{props: {phone} }">
          <v-list-item>
            <template v-slot:prepend>
              <v-icon size="32" icon="mdi-numeric-2-box-outline"></v-icon>
            </template>
            <v-list-item-title> Тайтл 2 {{phone}} </v-list-item-title>
          </v-list-item>
        </template>
        <template #bottom-items-mobile="{props: {phone} }">
          <v-list-item>
            <template v-slot:prepend>
              <v-icon size="32" icon="mdi-numeric-2-box-outline"></v-icon>
            </template>
            <v-list-item-title> Тайтл 2 {{phone}} </v-list-item-title>
          </v-list-item>
        </template>
        
      </phone-context-menu>
    `
  }),
  name: 'Desktop',
  args: {
    modelValue: '+380985777777'
  },
  parameters: {
    docs: { source: { code: PhoneContextMenuCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}