import SBottomMenu from '@/components/SBottomMenu.vue'
import { VBtn, VListItem } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/MENUS & LISTS/s-bottom-menu',
  component: SBottomMenu,
  subcomponents: { VBtn, VListItem }
}

export const Default = {
  render: (args) => ({
    components: { SBottomMenu, VBtn, VListItem },
    setup() {
      return { args }
    },
    template: `
      <v-btn variant="text">
        Меню
        <s-bottom-menu activator="parent">
          <v-list-item title="Item 1" @click=""></v-list-item>
          <v-list-item title="Item 2" @click=""></v-list-item>
          <v-list-item title="Item 3" append-icon="mdi-chevron-right">
            <s-bottom-menu activator="parent" submenu>
              <v-list-item title="SubItem 1" @click=""></v-list-item>
              <v-list-item title="SubItem 2" @click=""></v-list-item>
              <v-list-item title="SubItem 3" append-icon="mdi-chevron-right">
                <s-bottom-menu activator="parent" submenu>
                  <v-list-item title="SubItem 1" @click=""></v-list-item>
                  <v-list-item title="SubItem 2" @click=""></v-list-item>
                </s-bottom-menu>
              </v-list-item>
              <v-list-item title="SubItem 4" @click=""></v-list-item>
            </s-bottom-menu>
          </v-list-item>
        </s-bottom-menu>
      </v-btn>
    `
  }),
  name: 'По замовчуванню',
  args: {},
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
