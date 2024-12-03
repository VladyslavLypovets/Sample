import { VMenu, VIcon, VSwitch, VList, VListItem, VBtn } from "vuetify/lib/components/index.mjs"
import NestedMenuSingleLevel from "./examples/NestedMenu-SingleLevel.vue?raw"
import NestedMenuSingleLevelSwitch from "./examples/NestedMenu-SingleLevelSwitch.vue?raw"
import NestedMenuTwoLevels from "./examples/NestedMenu-TwoLevels.vue?raw"
import NestedMenuMaxFeatures from "./examples/NestedMenu-MaxFeatures.vue?raw"

export default {
  title: 'SLON/MENUS & LISTS/nested-menu',
  component: VMenu,
  subcomponents: { VIcon, VListItem, VBtn }
}

export const SingleLevel = {
  render: (args) => ({
    components: { VMenu, VIcon, VList, VListItem, VBtn },
    template: `
      <s-btn2 id="SingleLevelMenu" width="240" prepend-icon="mdi-numeric-1-box-outline">Однорівневе меню</s-btn2>

      <v-menu activator="#SingleLevelMenu" location="end">
        <v-list class="text-uppercase s-list cursor-pointer" max-height="384" width="140">
          <v-list-item>
            <template #prepend>
              <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
            </template>
            Тайтл 1
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
            </template>
            Тайтл 2
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-icon size="32"> mdi-numeric-3-box-outline </v-icon>
            </template>
            Тайтл 3
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-4-box-outline </v-icon>
            </template>
            Тайтл 4
          </v-list-item>
        </v-list>
      </v-menu>
    `
  }),
  name: 'SingleLevel',
  args: {},
  parameters: {
    docs: { source: { code: NestedMenuSingleLevel, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const SingleLevelSwitch = {
  render: (args) => ({
    components: { VMenu, VIcon, VSwitch, VList, VListItem, VBtn },
    template: `
      <s-btn2 id="SingleLevelSwitchMenu" width="280" prepend-icon="mdi-toggle-switch-off-outline">Однорівневе світч меню</s-btn2>

      <v-menu activator="#SingleLevelSwitchMenu" location="end">
        <v-list class="text-uppercase s-list cursor-pointer" max-height="384" width="200">
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-3" density="compact" @click.stop=""/>
              <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
            </template>
            Тайтл 1
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-3" density="compact" @click.stop=""/>
              <v-icon class="opacity-100" size="32" color="error">mdi-numeric-2-box-outline</v-icon>
            </template>
            Тайтл 2
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-3" density="compact" @click.stop=""/>
              <v-icon class="opacity-100" size="32" color="purple">mdi-numeric-3-box-outline</v-icon>
            </template>
            Тайтл 3
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-3" density="compact" @click.stop=""/>
              <v-icon class="opacity-100" size="32" color="green">mdi-numeric-4-box-outline</v-icon>
            </template>
            Тайтл 4
          </v-list-item>
        </v-list>        
      </v-menu>
    `
  }),
  name: 'SingleLevelSwitch',
  args: {},
  parameters: {
    docs: { source: { code: NestedMenuSingleLevelSwitch, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const TwoLevels = {
  render: (args) => ({
    components: { VMenu, VIcon, VSwitch, VList, VListItem, VBtn },
    template: `
      <s-btn2 id="parent-menu" width="220" prepend-icon="mdi-numeric-2-box-outline">Дворівневе меню</s-btn2>

      <!-- батьківське меню -->
      <v-menu activator="#parent-menu" location="end">
        <v-list class="text-uppercase s-list" max-height="384" width="200">
          <v-list-item id="sub-menu-1">
            <template #prepend>
              <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
            </template>
            Тайтл 1
            <template #append>
              <v-icon size="24">mdi-chevron-right</v-icon>
            </template>
          </v-list-item>
          <v-list-item id="sub-menu-2">
            <template #prepend>
              <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
            </template>
            Тайтл 2
            <template #append>
              <v-icon size="24">mdi-chevron-right</v-icon>
            </template>
          </v-list-item>
          <v-list-item id="sub-menu-3">
            <template #prepend>
              <v-icon size="32">mdi-numeric-3-box-outline</v-icon>
            </template>
            Тайтл 3
            <template #append>
              <v-icon size="24">mdi-chevron-right</v-icon>
            </template>
          </v-list-item>
          <v-list-item id="sub-menu-4">
            <template #prepend>
              <v-icon size="32">mdi-numeric-4-box-outline</v-icon>
            </template>
            Тайтл 4
          </v-list-item>
          <v-list-item id="sub-menu-5">
            <template #prepend>
              <v-icon class="opacity-100" color="warning" size="32">mdi-numeric-5-box-outline</v-icon>
            </template>
            Тайтл 5
          </v-list-item>          
        </v-list>

          <!-- підменю 1 -->
          <v-menu activator="#sub-menu-1" open-on-click submenu>
            <v-list class="s-list text-uppercase" max-height="384" width="200">
              <v-list-item>
                <template #prepend>
                  <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
                </template>
                Тайтл 1.1
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
                </template>
                Тайтл 1.2
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
                </template>
                Тайтл 1.3
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon size="32" class="opacity-100" color="lime-darken-2"> mdi-numeric-4-box-outline </v-icon>
                </template>
                Тайтл 1.4
              </v-list-item>
            </v-list>
          </v-menu>

          <!-- підменю 2 -->
          <v-menu activator="#sub-menu-2" open-on-click submenu>
            <v-list class="s-list text-uppercase" max-height="384" width="200">
              <v-list-item>
                <template #prepend>
                  <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
                </template>
                Тайтл 2.1
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
                </template>
                Тайтл 2.2
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon size="32" class="opacity-100" color="purple"> mdi-numeric-3-box-outline </v-icon>
                </template>
                Тайтл 2.3
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-icon size="32" class="opacity-100" color="pink"> mdi-numeric-4-box-outline </v-icon>
                </template>
                Тайтл 2.4
              </v-list-item>
            </v-list>
          </v-menu>

          <!-- підменю 3 -->
          <v-menu activator="#sub-menu-3" open-on-click submenu>
            <v-list class="text-uppercase s-list" max-height="384" width="200">
              <v-list-item>
                <template #prepend>
                  <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                  <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
                </template>
                Тайтл 3.1
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                  <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
                </template>
                Тайтл 3.2
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                  <v-icon class="opacity-100" size="32" color="error">mdi-numeric-3-box-outline</v-icon>
                </template>
                Тайтл 3.3
              </v-list-item>
            </v-list>
          </v-menu>

      </v-menu>
    `
  }),
  name: 'TwoLevels',
  args: {},
  parameters: {
    docs: { source: { code: NestedMenuTwoLevels, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const MaxFeatures = {
  render: (args) => ({
    components: { VMenu, VIcon, VSwitch, VList, VListItem, VBtn },
    template: `
      <s-btn2 id="menu" width="360" prepend-icon="mdi-auto-fix">Максимальна функціональність</s-btn2>

        <v-menu activator="#menu" location="end">
          <v-list class="s-list cursor-pointer">
            <v-list-item title="Текст" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32">mdi-format-text</v-icon>
              </template>
              <v-menu activator="parent" open-on-click submenu>
                <v-list class="s-list cursor-pointer">
                  <v-list-item title="Тайтл" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-minus</v-icon>
                    </template>
                    <v-menu activator="parent" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="Тайтл 1" />
                        <v-list-item title="Тайтл 2" />
                        <v-list-item title="Тайтл 3" />
                      </v-list>
                    </v-menu>
                  </v-list-item>
                  <v-list-item title="Сабтайтл" append-icon="mdi-chevron-right">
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
                  <v-list-item title="Контролзи" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-toggle-switch-off-outline</v-icon>
                    </template>
                    <v-menu activator="parent" width="160" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="Тайтл 1">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 2">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 3">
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
            <v-list-item title="Текст та іконки" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32">mdi-emoticon-cool-outline</v-icon>
              </template>
              <v-menu activator="parent" open-on-click submenu>
                <v-list class="s-list cursor-pointer">
                  <v-list-item title="Тайтл" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-minus</v-icon>
                    </template>
                    <v-menu activator="parent" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="Тайтл 1">
                          <template #prepend>
                            <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 2">
                          <template #prepend>
                            <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 3">
                          <template #prepend>
                            <v-icon class="opacity-100" size="32" color="error"
                              >mdi-numeric-3-box-outline</v-icon
                            >
                          </template>
                        </v-list-item>
                      </v-list>
                    </v-menu>
                  </v-list-item>
                  <v-list-item title="Сабтайтл" append-icon="mdi-chevron-right">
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
                  <v-list-item title="Контролзи" append-icon="mdi-chevron-right">
                    <template #prepend>
                      <v-icon size="32">mdi-toggle-switch-off-outline</v-icon>
                    </template>
                    <v-menu activator="parent" open-on-click submenu>
                      <v-list class="s-list cursor-pointer">
                        <v-list-item title="Тайтл 1">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                            <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 2">
                          <template #prepend>
                            <v-switch class="mr-3" density="compact" @click.stop="" />
                            <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
                          </template>
                        </v-list-item>
                        <v-list-item title="Тайтл 3">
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
            <v-list-item title="Без вложеності">
              <template #prepend>
                <v-icon size="32">mdi-square</v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-menu>

    `
  }),
  name: 'MaxFeatures',
  args: {},
  parameters: {
    docs: { source: { code: NestedMenuMaxFeatures, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}