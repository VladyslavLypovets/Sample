import { VMenu, VIcon, VList, VListItem, VContainer, VCard } from 'vuetify/lib/components/index.mjs'
import AbsoluteMenuExample from './examples/AbsoluteMenu.vue?raw'
import { ref } from 'vue'

export default {
  title: 'SLON/MENUS & LISTS/absolute-menu',
  component: VMenu,
  subcomponents: { VContainer, VCard, VIcon, VList, VListItem }
}

export const Default = {
  render: (args) => ({
    components: { VMenu, VContainer, VCard, VIcon, VList, VListItem },
    setup() {
      const menu = ref(false)
      const x = ref(0)
      const y = ref(0)

      function openAbsoluteMenu(event) {
        x.value = event.clientX
        y.value = event.clientY
        menu.value = true
      }

      return { menu, x, y, openAbsoluteMenu }
    },
    template: `
      <v-container fluid>
        <v-card width="240">
          <v-list class="s-list text-uppercase cursor-pointer">
            <v-list-item @click="openAbsoluteMenu">
              <template #prepend>
                <v-icon size="32">mdi-mouse-left-click-outline</v-icon>
              </template>
              Клікни лівою</v-list-item
            >
            <v-list-item @contextmenu.prevent="openAbsoluteMenu">
              <template #prepend>
                <v-icon size="32">mdi-mouse-right-click-outline</v-icon>
              </template>
              Клікни правою</v-list-item
            >
          </v-list>
        </v-card>

        <v-menu v-model="menu" :target="[x, y]">
          <v-card width="160">
            <v-list class="s-list cursor-pointer text-uppercase">
              <v-list-item @click="">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
                </template>
                Тайтл 1</v-list-item
              >
              <v-list-item @click="">
                <template #prepend>
                  <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
                </template>
                Тайтл 2</v-list-item
              >
              <v-list-item @click="">
                <template #prepend>
                  <v-icon class="opacity-100" color="error" size="32"
                    >mdi-numeric-3-box-outline</v-icon
                  > </template
                >Тайтл 3</v-list-item
              >
            </v-list>
          </v-card>
        </v-menu>
      </v-container>
    `
  }),
  name: 'Example',
  args: {},
  parameters: {
    docs: { source: { code: AbsoluteMenuExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
