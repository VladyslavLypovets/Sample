import { VMenu, VIcon, VSwitch, VList, VListItem } from "vuetify/lib/components/index.mjs"
import SBtn from "@/components/SBtn.vue"
// import NestedMenuExample from "./examples/NestedMenu.vue?raw"
import NestedMenuSingleLevel from "./examples/NestedMenu-SingleLevel.vue?raw"
import NestedMenuSingleLevelSwitch from "./examples/NestedMenu-SingleLevelSwitch.vue?raw"
import NestedMenuTwoLevels from "./examples/NestedMenu-TwoLevels.vue?raw"

export default {
  title: 'SLON/MENUS & LISTS/nested-menu',
  component: VMenu,
  subcomponents: { SBtn, VIcon, VListItem }
}

export const SingleLevel = {
  render: (args) => ({
    components: { VMenu,  SBtn, VIcon, VList, VListItem },
    template: `
      <s-btn id="SingleLevelMenu" width="200">Однорівневе меню</s-btn>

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
    components: { VMenu,  SBtn, VIcon, VSwitch, VList, VListItem },
    template: `
      <s-btn id="SingleLevelSwitchMenu" width="260">Однорівневе світч меню</s-btn>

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
    components: { VMenu,  SBtn, VIcon, VSwitch, VList, VListItem },
    template: `
      <s-btn id="menu" width="200">Вкладене меню
        <v-menu activator="#menu">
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
      </s-btn>
    `
  }),
  name: 'TwoLevels',
  args: {},
  parameters: {
    docs: { source: { code: NestedMenuTwoLevels, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

// export const MaxFeatures = {
//   render: (args) => ({
//     components: { VMenu,  SBtn, VIcon, VSwitch, VList, VListItem },
//     template: `
//       <s-btn id="menu" width="200">Вкладене меню
//         <v-menu activator="#menu">
//           <v-list class="s-list cursor-pointer">
//             <v-list-item title="Текст" append-icon="mdi-chevron-right">
//               <template #prepend>
//                 <v-icon size="32">mdi-format-text</v-icon>
//               </template>
//               <v-menu activator="parent" open-on-click submenu>
//                 <v-list class="s-list cursor-pointer">
//                   <v-list-item title="Тайтл" append-icon="mdi-chevron-right">
//                     <template #prepend>
//                       <v-icon size="32">mdi-minus</v-icon>
//                     </template>
//                     <v-menu activator="parent" open-on-click submenu>
//                       <v-list class="s-list cursor-pointer">
//                         <v-list-item title="Тайтл 1" />
//                         <v-list-item title="Тайтл 2" />
//                         <v-list-item title="Тайтл 3" />
//                       </v-list>
//                     </v-menu>
//                   </v-list-item>
//                   <v-list-item title="Сабтайтл" append-icon="mdi-chevron-right">
//                     <template #prepend>
//                       <v-icon size="32">mdi-text-short</v-icon>
//                     </template>
//                     <v-menu activator="parent" width="200" open-on-click submenu>
//                       <v-list class="s-list cursor-pointer">
//                         <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                           </template>
//                         </v-list-item>
//                       </v-list>
//                     </v-menu>
//                   </v-list-item>
//                   <v-list-item title="Контролзи" append-icon="mdi-chevron-right">
//                     <template #prepend>
//                       <v-icon size="32">mdi-toggle-switch-off-outline</v-icon>
//                     </template>
//                     <v-menu activator="parent" width="160" open-on-click submenu>
//                       <v-list class="s-list cursor-pointer">
//                         <v-list-item title="Тайтл 1">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 2">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 3">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                           </template>
//                         </v-list-item>
//                       </v-list>
//                     </v-menu>
//                   </v-list-item>
//                 </v-list>
//               </v-menu>
//             </v-list-item>
//             <v-list-item title="Текст та іконки" append-icon="mdi-chevron-right">
//               <template #prepend>
//                 <v-icon size="32">mdi-emoticon-cool-outline</v-icon>
//               </template>
//               <v-menu activator="parent" open-on-click submenu>
//                 <v-list class="s-list cursor-pointer">
//                   <v-list-item title="Тайтл" append-icon="mdi-chevron-right">
//                     <template #prepend>
//                       <v-icon size="32">mdi-minus</v-icon>
//                     </template>
//                     <v-menu activator="parent" open-on-click submenu>
//                       <v-list class="s-list cursor-pointer">
//                         <v-list-item title="Тайтл 1">
//                           <template #prepend>
//                             <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 2">
//                           <template #prepend>
//                             <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 3">
//                           <template #prepend>
//                             <v-icon class="opacity-100" size="32" color="error"
//                               >mdi-numeric-3-box-outline</v-icon
//                             >
//                           </template>
//                         </v-list-item>
//                       </v-list>
//                     </v-menu>
//                   </v-list-item>
//                   <v-list-item title="Сабтайтл" append-icon="mdi-chevron-right">
//                     <template #prepend>
//                       <v-icon size="32">mdi-text-short</v-icon>
//                     </template>
//                     <v-menu activator="parent" width="200" open-on-click submenu>
//                       <v-list class="s-list cursor-pointer">
//                         <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                             <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                             <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                             <v-icon class="opacity-100" size="32" color="error"
//                               >mdi-numeric-3-box-outline</v-icon
//                             >
//                           </template>
//                         </v-list-item>
//                       </v-list>
//                     </v-menu>
//                   </v-list-item>
//                   <v-list-item title="Контролзи" append-icon="mdi-chevron-right">
//                     <template #prepend>
//                       <v-icon size="32">mdi-toggle-switch-off-outline</v-icon>
//                     </template>
//                     <v-menu activator="parent" open-on-click submenu>
//                       <v-list class="s-list cursor-pointer">
//                         <v-list-item title="Тайтл 1">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                             <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 2">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                             <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
//                           </template>
//                         </v-list-item>
//                         <v-list-item title="Тайтл 3">
//                           <template #prepend>
//                             <v-switch class="mr-3" density="compact" @click.stop="" />
//                             <v-icon class="opacity-100" size="32" color="error"
//                               >mdi-numeric-3-box-outline</v-icon
//                             >
//                           </template>
//                         </v-list-item>
//                       </v-list>
//                     </v-menu>
//                   </v-list-item>
//                 </v-list>
//               </v-menu>
//             </v-list-item>
//             <v-list-item title="Без вложеності">
//               <template #prepend>
//                 <v-icon size="32">mdi-square</v-icon>
//               </template>
//             </v-list-item>
//           </v-list>
//         </v-menu>
//       </s-btn>
//     `
//   }),
//   name: 'MaxFeatures',
//   args: {},
//   parameters: {
//     docs: { source: { code: NestedMenuExample, format: true, language: 'html' } },
//     viewport: { defaultViewport: 'responsive' }
//   }
// }