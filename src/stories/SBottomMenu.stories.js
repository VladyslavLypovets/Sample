import SBottomMenu from '@/components/SBottomMenu.vue'
import SBtn from '@/components/SBtn.vue'
import { VNavigationDrawer, VIcon, VSwitch, VListItem } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/MENUS & LISTS/s-bottom-menu',
  component: SBottomMenu,
  subcomponents: { VNavigationDrawer, SBtn, VIcon, VSwitch, VListItem }
}

export const Default = {
  render: (args) => ({
    components: { SBottomMenu, VNavigationDrawer, SBtn, VIcon, VSwitch, VListItem },
    setup() {
      return { args }
    },
    template: `
      <v-navigation-drawer location="bottom" permanent>
        <s-btn id="menu" height="60px" icon="mdi-menu" block>
          <s-bottom-menu activator="#menu">
            <v-list-item title="ТЕКСТ" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32">mdi-format-text</v-icon>
              </template>
              <s-bottom-menu activator="parent" submenu>
                <v-list-item title="ТАЙТЛ" append-icon="mdi-chevron-right">
                  <template #prepend>
                    <v-icon size="32">mdi-format-text</v-icon>
                  </template>
                  <s-bottom-menu activator="parent" submenu>
                    <v-list-item title="ТАЙТЛ 1" @click="" />
                    <v-list-item title="ТАЙТЛ 2" @click="" />
                    <v-list-item title="ТАЙТЛ 3" @click="" />
                  </s-bottom-menu>
                </v-list-item>
                <v-list-item title="СВІТЧ" append-icon="mdi-chevron-right">
                  <template #prepend>
                    <v-icon size="32">mdi-toggle-switch-off-outline</v-icon>
                  </template>
                  <s-bottom-menu activator="parent" submenu>
                    <v-list-item title="ТАЙТЛ 1" @click="">
                      <template #prepend>
                        <v-switch @click.stop="" />
                      </template>
                    </v-list-item>
                    <v-list-item title="ТАЙТЛ 2" @click="">
                      <template #prepend>
                        <v-switch @click.stop="" />
                      </template>
                    </v-list-item>
                    <v-list-item title="ТАЙТЛ 3" @click="">
                      <template #prepend>
                        <v-switch @click.stop="" />
                      </template>
                    </v-list-item>
                  </s-bottom-menu>
                </v-list-item>
                <v-list-item title="САБТАЙТЛ+СВІТЧ" append-icon="mdi-chevron-right">
                  <template #prepend>
                    <v-icon size="32">mdi-format-list-text</v-icon>
                  </template>
                  <s-bottom-menu activator="parent" submenu>
                    <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1" @click="">
                      <template #prepend>
                        <v-switch @click.stop="" />
                      </template>
                    </v-list-item>
                    <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2" @click="">
                      <template #prepend>
                        <v-switch @click.stop="" />
                      </template>
                    </v-list-item>
                    <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3" @click="">
                      <template #prepend>
                        <v-switch @click.stop="" />
                      </template>
                    </v-list-item>
                  </s-bottom-menu>
                </v-list-item>
              </s-bottom-menu>
            </v-list-item>
            <v-list-item title="ТЕКСТ ТА ІКОНКИ" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32">mdi-emoticon-cool-outline</v-icon>
              </template>
              <s-bottom-menu activator="parent" submenu>
                <v-list-item title="ТАЙТЛ 1" @click="">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="ТАЙТЛ 2" @click="">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="ТАЙТЛ 3" @click="">
                  <template #prepend>
                    <v-icon class="opacity-100" size="32" color="error">mdi-numeric-3-box-outline</v-icon>
                  </template>
                </v-list-item>
              </s-bottom-menu>
            </v-list-item>
            <v-list-item title="БЕЗ ВЛОЖЕННОСТІ" @click="">
              <template #prepend>
                <v-icon size="32">mdi-square</v-icon>
              </template>
            </v-list-item>
            <!-- <v-list-item title="Item 4" append-icon="mdi-chevron-right">
              <s-bottom-menu activator="parent" submenu>
                <v-list-item title="SubItem 1" @click=""></v-list-item>
                <v-list-item title="SubItem 2" @click=""></v-list-item>
                <v-list-item title="SubItem 3" append-icon="mdi-chevron-right">
                  <s-bottom-menu activator="parent" submenu>
                    <v-list-item title="SubItem 1" @click=""></v-list-item>
                    <v-list-item title="SubItem 2" @click=""></v-list-item>
                  </s-bottom-menu>
                </v-list-item>
                <v-list-item title="SubItem 3" @click=""></v-list-item>
              </s-bottom-menu>
            </v-list-item> -->
          </s-bottom-menu>
        </s-btn>
      </v-navigation-drawer>
    `
  }),
  name: 'По замовчуванню',
  args: {},
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
