import SBottomMenu from '@/components/SBottomMenu.vue'
import SBottomMenuCode from "./examples/SBottomMenu.vue?raw"


import { VNavigationDrawer, VIcon, VSwitch, VListItem, VBtn } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/MENUS & LISTS/s-bottom-menu',
  component: SBottomMenu,
  subcomponents: { VNavigationDrawer, VBtn, VIcon, VSwitch, VListItem }
}

export const Default = {
  render: (args) => ({
    components: { SBottomMenu, VNavigationDrawer, VBtn, VIcon, VSwitch, VListItem },
    setup() {
      return { args }
    },
    template: `
      <v-navigation-drawer location="bottom" style="height: auto;" permanent>
        <s-btn id="menu" height="60px" prepend-icon="mdi-menu" block>
          <s-bottom-menu activator="#menu">
            <v-list-item title="Текст" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon >mdi-format-text</v-icon>
              </template>
              <s-bottom-menu activator="parent" submenu>
                <v-list-item title="Тайтл" append-icon="mdi-chevron-right">
                  <template #prepend>
                    <v-icon >mdi-format-text</v-icon>
                  </template>
                  <s-bottom-menu activator="parent" submenu>
                    <v-list-item title="Тайтл 1" @click="" />
                    <v-list-item title="Тайтл 2" @click="" />
                    <v-list-item title="Тайтл 3" @click="" />
                  </s-bottom-menu>
                </v-list-item>
                <v-list-item title="Світч" append-icon="mdi-chevron-right">
                  <template #prepend>
                    <v-icon >mdi-toggle-switch-off-outline</v-icon>
                  </template>
                  <s-bottom-menu activator="parent" submenu>
                    <v-list-item title="Тайтл 1" @click="">
                      <template #prepend>
                        <v-switch @click.stop="" />
                      </template>
                    </v-list-item>
                    <v-list-item title="Тайтл 2" @click="">
                      <template #prepend>
                        <v-switch @click.stop="" />
                      </template>
                    </v-list-item>
                    <v-list-item title="Тайтл 3" @click="">
                      <template #prepend>
                        <v-switch @click.stop="" />
                      </template>
                    </v-list-item>
                  </s-bottom-menu>
                </v-list-item>
                <v-list-item title="Сабтайтл+світч" append-icon="mdi-chevron-right">
                  <template #prepend>
                    <v-icon >mdi-format-list-text</v-icon>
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
            <v-list-item title="Текст та іконки" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon >mdi-emoticon-cool-outline</v-icon>
              </template>
              <s-bottom-menu activator="parent" submenu>
                <v-list-item title="Тайтл 1" @click="">
                  <template #prepend>
                    <v-icon >mdi-numeric-1-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 2" @click="">
                  <template #prepend>
                    <v-icon >mdi-numeric-2-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 3" @click="">
                  <template #prepend>
                    <v-icon class="opacity-100"  color="error">mdi-numeric-3-box-outline</v-icon>
                  </template>
                </v-list-item>
              </s-bottom-menu>
            </v-list-item>
            <v-list-item title="Без Вложеності" @click="">
              <template #prepend>
                <v-icon >mdi-square</v-icon>
              </template>
            </v-list-item>
          </s-bottom-menu>
        </s-btn>
      </v-navigation-drawer>
    `
  }),
  name: 'Mobile',
  args: {},
  parameters: {
    docs: { source: { code: SBottomMenuCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'mobile1' }
  }
}
