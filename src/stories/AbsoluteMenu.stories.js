import { VMenu, VIcon, VList, VListItem, VContainer } from 'vuetify/lib/components/index.mjs'
import AbsoluteMenuExample from './examples/AbsoluteMenu-example.vue?raw'
import { ref } from 'vue'

export default {
  title: 'SLON/MENUS & LISTS/absolute-menu',
  component: VMenu,
  subcomponents: { VContainer, VIcon, VList, VListItem }
}

export const Default = {
  render: (args) => ({
    components: { VMenu, VContainer, VIcon, VList, VListItem },
    setup() {
      const menu = ref(false)
      const x = ref(0)
      const y = ref(0)

      function openContextMenu(event) {
        x.value = event.clientX
        y.value = event.clientY
        menu.value = true
      }

      return { menu, x, y, openContextMenu }
    },
    template: `
      <v-container class="bg-grey-darken-2 h-screen w-100" fluid @contextmenu.prevent="openContextMenu">
        Клікни правою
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
  name: 'Приклад',
  args: {},
  parameters: {
    docs: { source: { code: AbsoluteMenuExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
