import { ref } from 'vue'
import {
  VCard,
  VList,
  VListItem,
  VListItemSubtitle,
  VIcon,
  VSwitch,
  VCheckbox,
  VRadioGroup,
  VRadio,
  VAvatar,
  VImg,
  VCardTitle,
  VCardText,
  VListGroup
} from 'vuetify/lib/components/index.mjs'
import SForm from '@/components/SForm.vue'
import SBtn from '@/components/SBtn.vue'
import VListSimple from './examples/VList-simple.vue?raw'
import VListIconSlots from './examples/VList-icon-slots.vue?raw'
import VListControls from './examples/VList-controls.vue?raw'
import VListPerson from './examples/VList-person.vue?raw'
import VListForm from './examples/VList-form.vue?raw'
import VListExpasion from './examples/VList-expasion.vue?raw'

export default {
  title: 'SLON/MENUS & LISTS/v-list',
  component: VList,
  subcomponents: {
    VCard,
    VListItem,
    VListItemSubtitle,
    VIcon,
    VSwitch,
    VCheckbox,
    VRadioGroup,
    VRadio,
    VAvatar,
    VImg
  }
}

export const Simple = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle },
    template: `
      <div class="d-flex flex-wrap">

        <!-- однорядний список (тайтл) -->
        <v-card class="ma-2" width="120" height="fit-content">
          <v-list class="s-list text-uppercase">
            <v-list-item>Тайтл 1</v-list-item>
            <v-list-item>Тайтл 2</v-list-item>
            <v-list-item>Тайтл 3</v-list-item>
          </v-list>
        </v-card>

        <!-- дворядний список (тайтл + сабтайтл) -->
        <v-card class="ma-2" width="120" height="fit-content">
          <v-list class="s-list">
            <v-list-item>
              <v-list-item-title>Тайтл 1</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <v-list-item-title>Тайтл 2</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <v-list-item-title>Тайтл 3</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
            </v-list-item>            
          </v-list>
        </v-card>

        <!-- трирядний список (тайтл + сабтайтл + сабтайтл) -->
        <v-card class="ma-2" width="160" height="fit-content">
          <v-list class="s-list">
            <v-list-item title="Тайтл 1">
              <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
              <v-list-item-subtitle>Сабсабтайтл 1</v-list-item-subtitle>
            </v-list-item>
            <v-list-item title="Тайтл 2">
              <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
              <v-list-item-subtitle>Сабсабтайтл 2</v-list-item-subtitle>
            </v-list-item>
            <v-list-item title="Тайтл 3">
              <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
              <v-list-item-subtitle>Сабсабтайтл 3</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>

      </div>
    `
  }),
  name: 'Simple lists',
  parameters: {
    docs: { source: { code: VListSimple, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const IconAndSlots = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle, VIcon },
    template: `
      <div class="d-flex flex-wrap">

        <!-- список іконка + тайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="s-list text-uppercase" max-height="144">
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
                <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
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
        </v-card>

        <!-- список іконка + тайтл + сабтайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="s-list">
            <v-list-item>
              <template #prepend>
                <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
              </template>
              <v-list-item-title>Тайтл 1</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
            </v-list-item>       
            <v-list-item>
              <template #prepend>
                <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
              </template>
              <v-list-item-title>Тайтл 2</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
            </v-list-item>       
            <v-list-item>
              <template #prepend>
                <v-icon class="opacity-100" color="error" size="32"> mdi-numeric-3-box-outline </v-icon>
              </template>
              <v-list-item-title>Тайтл 3</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
            </v-list-item>                   
          </v-list>
        </v-card>

        <!-- список іконка + тайтл + шеврон -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="s-list text-uppercase" max-height="144">
            <v-list-item>
              <template #prepend>
                <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
              </template>
              Тайтл 1
              <template #append>
                <v-icon size="24">mdi-chevron-right</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
              </template>
              Тайтл 2
              <template #append>
                <v-icon size="24">mdi-chevron-right</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon class="opacity-100" color="error" size="32">mdi-numeric-3-box-outline</v-icon>
              </template>
              Тайтл 3
              <template #append>
                <v-icon size="24">mdi-chevron-right</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon class="opacity-100" color="warning" size="32">mdi-numeric-4-box-outline</v-icon>
              </template>
              Тайтл 4
              <template #append>
                <v-icon size="24">mdi-chevron-right</v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>

        <!-- список драг + іконка + тайтл + 3 крапки -->
        <v-card class="ma-2" width="200" height="fit-content">
          <v-list class="s-list">
            <v-list-item>
              <template #prepend>
                <v-icon size="32"> mdi-drag-vertical </v-icon>
                <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
              </template>
              Тайтл 1
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon size="32"> mdi-drag-vertical </v-icon>
                <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
              </template>
              Тайтл 2
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon size="32"> mdi-drag-vertical </v-icon>
                <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
              </template>
              Тайтл 3
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </div>
    `
  }),
  name: 'Lists with icons & slots',
  parameters: {
    docs: { source: { code: VListIconSlots, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Controls = {
  render: (args) => ({
    components: {
      VCard,
      VList,
      VListItem,
      VListItemSubtitle,
      VIcon,
      VSwitch,
      VCheckbox,
      VRadioGroup,
      VRadio
    },
    template: `
      <div class="d-flex flex-wrap">

        <!-- список світч + тайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="s-list text-uppercase">
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-2" density="compact" />
              </template>
              Тайтл 1
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-2" density="compact" />
              </template>
              Тайтл 2
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-2" density="compact" />
              </template>
              Тайтл 3
            </v-list-item>
          </v-list>
        </v-card>

        <!-- список радіо + тайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="s-list text-uppercase">
            <v-radio-group>
              <v-list-item>
                <template #prepend>
                  <v-radio value="1"></v-radio>
                </template>
                Тайтл 1
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-radio value="2"></v-radio>
                </template>
                Тайтл 2
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-radio value="3"></v-radio>
                </template>
                Тайтл 3
              </v-list-item>
            </v-radio-group>
          </v-list>
        </v-card>

        <!-- список чекбокс + тайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="s-list text-uppercase">
            <v-list-item>
              <template #prepend>
                <v-checkbox density="compact" />
              </template>
              Тайтл 1
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-checkbox density="compact" />
              </template>
              Тайтл 2
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-checkbox density="compact" />
              </template>
              Тайтл 3
            </v-list-item>
          </v-list>
        </v-card>

      </div>

      <div class="d-flex flex-wrap">

        <!-- список світч + іконка + тайтл -->
        <v-card class="ma-2" width="200" height="fit-content">
          <v-list class="s-list text-uppercase">
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
              </template>
              Тайтл 1
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
              </template>
              Тайтл 2
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-icon class="opacity-100" size="32" color="error">mdi-numeric-3-box-outline</v-icon>
              </template>
              Тайтл 3
            </v-list-item>
          </v-list>
        </v-card>

        <!-- список радіо + іконка + тайтл --> 
        <v-card class="ma-2" width="200" height="fit-content">
          <v-list class="s-list text-uppercase">
            <v-radio-group>
              <v-list-item>
                <template #prepend>
                  <v-radio value="1"></v-radio>
                  <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
                </template>
                Тайтл 1
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-radio value="2"></v-radio>
                  <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
                </template>
                Тайтл 2
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-radio value="3"></v-radio>
                  <v-icon class="opacity-100" color="error" size="32">mdi-numeric-3-box-outline</v-icon>
                </template>
                Тайтл 3
              </v-list-item>
            </v-radio-group>
          </v-list>
        </v-card>

        <!-- список драг + світч + тайтл + 3 крапки -->
        <v-card class="ma-2" width="240" height="fit-content">
          <v-list class="s-list text-uppercase" max-height="144">
            <v-list-item>
              <template #prepend>
                <v-icon size="32">mdi-drag-vertical</v-icon>
                <v-switch class="ml-3" density="compact" />
              </template>
              Тайтл 1
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon size="32">mdi-drag-vertical</v-icon>
                <v-switch class="ml-3" density="compact" />
              </template>
              Тайтл 2
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon size="32">mdi-drag-vertical</v-icon>
                <v-switch class="ml-3" density="compact" />
              </template>
              Тайтл 3
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon size="32">mdi-drag-vertical</v-icon>
                <v-switch class="ml-3" density="compact" />
              </template>
              Тайтл 4
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>

      </div>
    `
  }),
  name: 'Lists with controls',
  parameters: {
    docs: { source: { code: VListControls, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Person = {
  render: (args) => ({
    components: {
      VCard,
      VList,
      VListItem,
      VListItemSubtitle,
      VIcon,
      VSwitch,
      VCheckbox,
      VRadioGroup,
      VRadio,
      VAvatar,
      VImg
    },
    template: `
      <div class="d-flex flex-wrap">

        <!-- список аватар + тайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="s-list">
            <v-list-item>
              <template #prepend>
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg" />
                </v-avatar>
              </template>
              Тайтл 1
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg" />
                </v-avatar>
              </template>
              Тайтл 2
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg" />
                </v-avatar>
              </template>
              Тайтл 3
            </v-list-item>
          </v-list>
        </v-card>

        <!-- список світч + аватар + тайтл -->
        <v-card class="ma-2" width="200" height="fit-content">
          <v-list class="s-list">
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg" />
                </v-avatar>
              </template>
              Тайтл 1
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg" />
                </v-avatar>
              </template>
              Тайтл 2
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg" />
                </v-avatar>
              </template>
              Тайтл 3
            </v-list-item>
          </v-list>
        </v-card>

        <!-- список аватар + тайтл + сабтайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="s-list">
            <v-list-item>
              <template #prepend>
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg" />
                </v-avatar>
              </template>
              <v-list-item-title>Тайтл 1</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg" />
                </v-avatar>
              </template>
              <v-list-item-title>Тайтл 2</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg" />
                </v-avatar>
              </template>
              <v-list-item-title>Тайтл 3</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>

        <!-- список світч + аватар + тайтл + сабтайтл -->
        <v-card class="ma-2" width="220" height="fit-content">
          <v-list class="s-list">
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg" />
                </v-avatar>
              </template>
              <v-list-item-title>Тайтл 1</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg" />
                </v-avatar>
              </template>
              <v-list-item-title>Тайтл 2</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-avatar>
                  <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg" />
                </v-avatar>
              </template>
              <v-list-item-title>Тайтл 3</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>

      </div>
    `
  }),
  name: 'Avatar lists',
  parameters: {
    docs: { source: { code: VListPerson, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ExpansionsList = {
  render: (args) => ({
    components: { VCard, VCard, VCardTitle, VCardText, VList, VListGroup, VListItem, VIcon, SBtn },
    setup() {
      const toggle = ref(false)
      return { toggle }
    },
    template: `
       <div class="d-flex">
        <v-card class="mx-4" width="320" height="fit-content">
          <v-card-title class="ma-0 pa-0">
            <v-list-item class="border-b">
              <template #prepend>
                <v-icon>mdi-numeric-0-box-multiple-outline</v-icon>
              </template>
              <div class="text-uppercase cursor-pointer" @click.stop="toggle = !toggle">
                Назва віджета
              </div>
              <template #append>
                <s-btn icon="mdi-cog" />
              </template>
            </v-list-item>
          </v-card-title>
          <template v-if="toggle">
            <v-card-text class="pa-0">
              <v-list class="s-list" v-model="selected">
                <v-list-group value="group1">
                  <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props" title="ГРУПА 1">
                      <template #prepend>
                        <v-icon size="32">mdi-numeric-1-circle</v-icon>
                      </template>
                    </v-list-item>
                  </template>
                  <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                </v-list-group>
                <v-list-group value="group2">
                  <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props" title="ГРУПА 2">
                      <template #prepend>
                        <v-icon size="32">mdi-numeric-2-circle</v-icon>
                      </template>
                    </v-list-item>
                  </template>
                  <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                </v-list-group>
                <v-list-group value="group3">
                  <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props" title="ГРУПА 3">
                      <template #prepend>
                        <v-icon size="32">mdi-numeric-3-circle</v-icon>
                      </template>
                    </v-list-item>
                  </template>
                  <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                </v-list-group>
              </v-list>
            </v-card-text>
          </template>
        </v-card>

        <v-card class="mx-4" width="320" height="fit-content">
          <v-card-title class="ma-0 pa-0">
            <v-list-item class="border-b">
              <template #prepend>
                <v-icon>mdi-numeric-0-box-multiple-outline</v-icon>
              </template>
              <div class="text-uppercase cursor-pointer" @click.stop="toggle = !toggle">
                Назва віджета
              </div>
              <template #append>
                <s-btn icon="mdi-cog" />
              </template>
            </v-list-item>
          </v-card-title>
          <template v-if="toggle">
            <v-card-text class="pa-0">
              <v-list class="s-list" v-model="selected">
                <v-list-group value="group1">
                  <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props" title="ГРУПА 1"> </v-list-item>
                  </template>
                  <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                </v-list-group>
                <v-list-group value="group2">
                  <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props" title="ГРУПА 2"> </v-list-item>
                  </template>
                  <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                </v-list-group>
                <v-list-group value="group3">
                  <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props" title="ГРУПА 3"> </v-list-item>
                  </template>
                  <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                  <v-list-item class="border-b" title="Тайтл 3" subtitle="Сабтайтл 3">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                    </template>
                  </v-list-item>
                </v-list-group>
              </v-list>
            </v-card-text>
          </template>
        </v-card>

        <v-card class="mx-4" width="320" height="fit-content">
          <v-card-text class="pa-0">
            <v-list class="s-list" v-model="selected">
              <v-list-group value="group1">
                <template v-slot:activator="{ props }">
                  <v-list-item v-bind="props" title="ГРУПА 1">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-1-circle</v-icon>
                    </template>
                  </v-list-item>
                </template>
                <v-list-item title="ТАЙТЛ 1">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="ТАЙТЛ 2">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item class="border-b" title="ТАЙТЛ 3">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                  </template>
                </v-list-item>
              </v-list-group>
              <v-list-group value="group2">
                <template v-slot:activator="{ props }">
                  <v-list-item v-bind="props" title="ГРУПА 2">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-2-circle</v-icon>
                    </template>
                  </v-list-item>
                </template>
                <v-list-item title="ТАЙТЛ 1">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="ТАЙТЛ 2">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item class="border-b" title="ТАЙТЛ 3">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                  </template>
                </v-list-item>
              </v-list-group>
              <v-list-group value="group3">
                <template v-slot:activator="{ props }">
                  <v-list-item v-bind="props" title="ГРУПА 3">
                    <template #prepend>
                      <v-icon size="32">mdi-numeric-3-circle</v-icon>
                    </template>
                  </v-list-item>
                </template>
                <v-list-item title="ТАЙТЛ 1">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-1-circle-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="ТАЙТЛ 2">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-2-circle-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item class="border-b" title="ТАЙТЛ 3">
                  <template #prepend>
                    <v-icon size="32">mdi-numeric-3-circle-outline</v-icon>
                  </template>
                </v-list-item>
              </v-list-group>
            </v-list>
          </v-card-text>
        </v-card>
      </div>
    `
  }),
  name: 'Expansion lists',
  parameters: {
    docs: { source: { code: VListExpasion, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ListInForms = {
  render: (args) => ({
    components: { SForm, SBtn, VList, VListItem, VSwitch, VRadioGroup, VRadio },
    template: `
    <div class="d-flex flex-wrap">
      <s-form title="Тайтл" cardTextClass="pa-0" width="220" height="266" variant="close">
        <template #activator="{ props }">
          <s-btn v-bind="props" width="220">Світч список у формі</s-btn>
        </template>
        <v-list class="s-list text-uppercase text-truncate">
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-1" density="compact" @click.stop="" />
            </template>
            Тайтл 1
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-1" density="compact" @click.stop="" />
            </template>
            Тайтл 2
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-1" density="compact" @click.stop="" />
            </template>
            Тайтл 3
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-1" density="compact" @click.stop="" />
            </template>
            Тайтл 4
          </v-list-item>
        </v-list>
      </s-form>

      <s-form title="Тайтл" cardTextClass="pa-0" width="220" height="262" variant="edit">
        <template #activator="{ props }">
          <s-btn v-bind="props" width="220">Радіо список у формі</s-btn>
        </template>
        <v-list class="s-list text-uppercase text-truncate">
          <v-radio-group>
            <v-list-item>
              <template #prepend>
                <v-radio value="1" />
              </template>
              Тайтл 1
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-radio value="2" />
              </template>
              Тайтл 2
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-radio value="3" />
              </template>
              Тайтл 3
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-radio value="4" />
              </template>
              Тайтл 4
            </v-list-item>
          </v-radio-group>
        </v-list>
      </s-form>
    </div>
    `
  }),
  name: 'Lists in forms',
  parameters: {
    docs: { source: { code: VListForm, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
