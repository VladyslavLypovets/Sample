import { VMenu, VIcon, VSwitch, VList, VListItem } from "vuetify/lib/components/index.mjs"
import SBtn from "@/components/SBtn.vue"
import NestedMenuExample from "./examples/NestedMenu.vue?raw"

export default {
  title: 'SLON/MENUS & LISTS/nested-menu',
  component: VMenu,
  subcomponents: { SBtn, VIcon, VSwitch, VListItem }
}

export const Default = {
  render: (args) => ({
    components: { VMenu,  SBtn, VIcon, VSwitch, VList, VListItem },
    template: `
      <s-btn id="menu" width="200" filled>Вложене меню
        <v-menu activator="#menu">
          <v-list class="s-list cursor-pointer">
            <v-list-item title="ТЕКСТ" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32">mdi-format-text</v-icon>
              </template>
              <v-menu activator="parent" open-on-click submenu>
                <v-list class="s-list cursor-pointer">
                  <v-list-item title="ТАЙТЛ" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-minus</v-icon>
                    </template>
                    <v-menu activator="parent" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="ТАЙТЛ 1" />
                        <v-list-item title="ТАЙТЛ 2" />
                        <v-list-item title="ТАЙТЛ 3" />
                      </v-list>
                    </v-menu>
                  </v-list-item>
                  <v-list-item title="САБТАЙТЛ" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-text-short</v-icon>
                    </template>
                    <v-menu activator="parent" width="200" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                          </template>
                        </v-list-item>
                      </v-list>
                    </v-menu>
                  </v-list-item>
                  <v-list-item title="КОНТРОЛЗИ" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-toggle-switch-off-outline</v-icon>
                    </template>
                    <v-menu activator="parent" width="160" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="ТАЙТЛ 1">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                          </template>
                        </v-list-item>
                        <v-list-item title="ТАЙТЛ 2">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                          </template>
                        </v-list-item>
                        <v-list-item title="ТАЙТЛ 3">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                          </template>
                        </v-list-item>
                      </v-list>
                    </v-menu>
                  </v-list-item>
                </v-list>
              </v-menu>
            </v-list-item>
            <v-list-item title="ТЕКСТ ТА ІКОНКИ" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32">mdi-emoticon-cool-outline</v-icon>
              </template>
              <v-menu activator="parent" open-on-click submenu>
                <v-list class="s-list cursor-pointer">
                  <v-list-item title="ТАЙТЛ" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-minus</v-icon>
                    </template>
                    <v-menu activator="parent" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="ТАЙТЛ 1">
                          <template #prepend>
                            <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="ТАЙТЛ 2">
                          <template #prepend>
                            <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="ТАЙТЛ 3">
                          <template #prepend>
                            <v-icon class="opacity-100" size="32" color="error"
                              >mdi-numeric-3-box-outline</v-icon
                            >
                          </template>
                        </v-list-item>
                      </v-list>
                    </v-menu>
                  </v-list-item>
                  <v-list-item title="САБТАЙТЛ" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-text-short</v-icon>
                    </template>
                    <v-menu activator="parent" width="200" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                            <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                            <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                            <v-icon class="opacity-100" size="32" color="error"
                              >mdi-numeric-3-box-outline</v-icon
                            >
                          </template>
                        </v-list-item>
                      </v-list>
                    </v-menu>
                  </v-list-item>
                  <v-list-item title="КОНТРОЛЗИ" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-toggle-switch-off-outline</v-icon>
                    </template>
                    <v-menu activator="parent" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="ТАЙТЛ 1">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                            <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="ТАЙТЛ 2">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                            <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="ТАЙТЛ 3">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                            <v-icon class="opacity-100" size="32" color="error"
                              >mdi-numeric-3-box-outline</v-icon
                            >
                          </template>
                        </v-list-item>
                      </v-list>
                    </v-menu>
                  </v-list-item>
                </v-list>
              </v-menu>
            </v-list-item>
            <v-list-item title="БЕЗ ВЛОЖЕННОСТІ">
              <template #prepend>
                <v-icon size="32">mdi-square</v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-menu>
      </s-btn>
    `
  }),
  name: 'Приклад',
  args: {},
  parameters: {
    docs: { source: { code: NestedMenuExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}