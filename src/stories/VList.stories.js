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
  VListGroup,
  VBtn,
  VMenu
} from 'vuetify/lib/components/index.mjs'
import SForm from '@/components/SForm.vue'
import VListTextTitle from './examples/VList-text-title.vue?raw'
import VListTextTitleSubtitle from './examples/VList-text-titleSubtitle.vue?raw'
import VListTextTitleSubtitleSubtitle from './examples/VList-text-titleSubtitleSubtitle.vue?raw'
import VListIconsTitle from './examples/VList-icons-Title.vue?raw'
import VListIconsTitleSubtitle from './examples/VList-icons-TitleSubtitle.vue?raw'
import VListIconsTitleChevron from './examples/VList-icons-TitleChevron.vue?raw'
import VListIconsDragTitleMenu from './examples/VList-icons-DragTitleMenu.vue?raw'
import VListControlsSwitchTitle from './examples/VList-controls-switchTitle.vue?raw'
import VListControlsRadioTitle from './examples/VList-controls-radioTitle.vue?raw'
import VListControlsCheckboxTitle from './examples/VList-controls-checkboxTitle.vue?raw'
import VListControlsSwitchIconTitle from './examples/VList-controls-switchIconTitle.vue?raw'
import VListControlsRadioIconTitle from './examples/VList-controls-radioIconTitle.vue?raw'
import VListControlsDragSwitchTitleMenu from './examples/VList-controls-dragSwitchTitleMenu.vue?raw'
import VListAvatarTitle from './examples/VList-avatar-title.vue?raw'
import VListAvatarSwitchTitle from './examples/VList-avatar-switchTitle.vue?raw'
import VListAvatarTitleSubtitle from './examples/VList-avatar-titleSubtitle.vue?raw'
import VListAvatarSwitchTitleSubtitle from './examples/VList-avatar-switchTitleSubtitle.vue?raw'
import VListExpasionGroupIcons from './examples/VList-expasion-groupicons.vue?raw'
import VListExpasionGroup from './examples/VList-expasion-group.vue?raw'
import VListExpasionWithoutCardTitle  from './examples/VList-expasion-withoutcardtitle.vue?raw'
import VListFormSwitch from './examples/VList-form-switch.vue?raw'
import VListFormRadio from './examples/VList-form-radio.vue?raw'
import VListAvatarSwitchTitleSubtitleMenuExample from './examples/VListAvatarSwitchTitleSubtitleMenu.vue?raw'
import VListAvatarSwitchTitleSubtitleMenu from './examples/VListAvatarSwitchTitleSubtitleMenu.vue'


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
    VImg,
    VBtn,
    VListAvatarSwitchTitleSubtitleMenu
  }
}

export const TextTitle = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle },
    template: `

        <!-- однорядний список (тайтл) -->
        <v-card class="ma-2" width="120" height="fit-content">
          <v-list class="text-uppercase s-list">
            <v-list-item>Тайтл 1</v-list-item>
            <v-list-item>Тайтл 2</v-list-item>
            <v-list-item>Тайтл 3</v-list-item>
          </v-list>
        </v-card>
    `
  }),
  name: 'textList (Title)',
  parameters: {
    docs: { source: { code: VListTextTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
export const TextTitleWithoutSelection = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle },
    template: `

        <!-- однорядний список (тайтл) -->
        <v-card class="ma-2" width="120" height="fit-content">
          <v-list class="text-uppercase s-list without-selection">
            <v-list-item>Тайтл 1</v-list-item>
            <v-list-item>Тайтл 2</v-list-item>
            <v-list-item>Тайтл 3</v-list-item>
          </v-list>
        </v-card>
    `
  }),
  name: 'textList (Title) - without selection',
  parameters: {
    docs: { source: { code: VListTextTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const TextTitleSubtitle = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle },
    template: `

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
    `
  }),
  name: 'textList (Title & Subtitle)',
  parameters: {
    docs: { source: { code: VListTextTitleSubtitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const TextTitleSubtitleSubtitle = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle },
    template: `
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
    `
  }),
  name: 'textList (Title & Subtitle & Subtitle)',
  parameters: {
    docs: { source: { code: VListTextTitleSubtitleSubtitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const IconsTitle = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle, VIcon },
    template: `
        <!-- список іконка + тайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="text-uppercase s-list" max-height="144">
            <v-list-item>
              <template #prepend>
                <v-icon> mdi-numeric-1-box-outline </v-icon>
              </template>
              Тайтл 1
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon> mdi-numeric-2-box-outline </v-icon>
              </template>
              Тайтл 2
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
              </template>
              Тайтл 3
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon class="opacity-100" color="error"> mdi-numeric-4-box-outline </v-icon>
              </template>
              Тайтл 4
            </v-list-item>
          </v-list>
        </v-card>
    `
  }),
  name: 'iconList (Icon & Title)',
  parameters: {
    docs: { source: { code: VListIconsTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const IconsTitleSubtitle = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle, VIcon },
    template: `
        <!-- список іконка + тайтл + сабтайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="s-list">
            <v-list-item>
              <template #prepend>
                <v-icon> mdi-numeric-1-box-outline </v-icon>
              </template>
              <v-list-item-title>Тайтл 1</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
            </v-list-item>       
            <v-list-item>
              <template #prepend>
                <v-icon> mdi-numeric-2-box-outline </v-icon>
              </template>
              <v-list-item-title>Тайтл 2</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>
            </v-list-item>       
            <v-list-item>
              <template #prepend>
                <v-icon class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
              </template>
              <v-list-item-title>Тайтл 3</v-list-item-title>
              <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>
            </v-list-item>                   
          </v-list>
        </v-card>
    `
  }),
  name: 'iconList (Icon & Title & Subtitle)',
  parameters: {
    docs: { source: { code: VListIconsTitleSubtitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const IconsTitleChevron = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle, VIcon },
    template: `
        <!-- список іконка + тайтл + шеврон -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="text-uppercase s-list" max-height="144">
            <v-list-item>
              <template #prepend>
                <v-icon>mdi-numeric-1-box-outline</v-icon>
              </template>
              Тайтл 1
              <template #append>
                <v-icon size="24">mdi-chevron-right</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon>mdi-numeric-2-box-outline</v-icon>
              </template>
              Тайтл 2
              <template #append>
                <v-icon size="24">mdi-chevron-right</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon class="opacity-100" color="error">mdi-numeric-3-box-outline</v-icon>
              </template>
              Тайтл 3
              <template #append>
                <v-icon size="24">mdi-chevron-right</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon class="opacity-100" color="warning">mdi-numeric-4-box-outline</v-icon>
              </template>
              Тайтл 4
              <template #append>
                <v-icon size="24">mdi-chevron-right</v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
    `
  }),
  name: 'iconList (Icon & Title & Chevron)',
  parameters: {
    docs: { source: { code: VListIconsTitleChevron, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const IconsDragTitleMenu = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle, VIcon },
    template: `
        <!-- список драг + іконка + тайтл + 3 крапки -->
        <v-card class="ma-2" width="200" height="fit-content">
          <v-list class="s-list">
            <v-list-item>
              <template #prepend>
                <v-icon> mdi-drag-vertical </v-icon>
                <v-icon> mdi-numeric-1-box-outline </v-icon>
              </template>
              Тайтл 1
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon> mdi-drag-vertical </v-icon>
                <v-icon> mdi-numeric-2-box-outline </v-icon>
              </template>
              Тайтл 2
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon> mdi-drag-vertical </v-icon>
                <v-icon class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
              </template>
              Тайтл 3
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
    `
  }),
  name: 'iconList (Drag & Icon & Title & Menu)',
  parameters: {
    docs: { source: { code: VListIconsDragTitleMenu, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ControlsSwitchTitle = {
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
        <!-- список світч + тайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="text-uppercase s-list">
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
    `
  }),
  name: 'controlsList (Switch & Title)',
  parameters: {
    docs: { source: { code: VListControlsSwitchTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ControlsRadioTitle = {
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
        <!-- список радіо + тайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="text-uppercase s-list">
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
    `
  }),
  name: 'controlsList (Radio & Title)',
  parameters: {
    docs: { source: { code: VListControlsRadioTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ControlsCheckboxTitle = {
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
        <!-- список чекбокс + тайтл -->
        <v-card class="ma-2" width="180" height="fit-content">
          <v-list class="text-uppercase s-list">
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
    `
  }),
  name: 'controlsList (Checkbox & Title)',
  parameters: {
    docs: { source: { code: VListControlsCheckboxTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ControlsSwitchIconTitle = {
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
        <!-- список світч + іконка + тайтл -->
        <v-card class="ma-2" width="200" height="fit-content">
          <v-list class="text-uppercase s-list">
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-icon>mdi-numeric-1-box-outline</v-icon>
              </template>
              Тайтл 1
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-icon>mdi-numeric-2-box-outline</v-icon>
              </template>
              Тайтл 2
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-icon class="opacity-100" color="error">mdi-numeric-3-box-outline</v-icon>
              </template>
              Тайтл 3
            </v-list-item>
          </v-list>
        </v-card>
    `
  }),
  name: 'controlsList (Switch & Icon & Title)',
  parameters: {
    docs: { source: { code: VListControlsSwitchIconTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ControlsRadioIconTitle = {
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
        <!-- список радіо + іконка + тайтл --> 
        <v-card class="ma-2" width="200" height="fit-content">
          <v-list class="text-uppercase s-list">
            <v-radio-group>
              <v-list-item>
                <template #prepend>
                  <v-radio class="mr-1" value="1"></v-radio>
                  <v-icon>mdi-numeric-1-box-outline</v-icon>
                </template>
                Тайтл 1
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-radio class="mr-1" value="2"></v-radio>
                  <v-icon>mdi-numeric-2-box-outline</v-icon>
                </template>
                Тайтл 2
              </v-list-item>
              <v-list-item>
                <template #prepend>
                  <v-radio class="mr-1" value="3"></v-radio>
                  <v-icon class="opacity-100" color="error">mdi-numeric-3-box-outline</v-icon>
                </template>
                Тайтл 3
              </v-list-item>
            </v-radio-group>
          </v-list>
        </v-card>
    `
  }),
  name: 'controlsList (Radio & Icon & Title)',
  parameters: {
    docs: { source: { code: VListControlsRadioIconTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ControlsDragSwitchTitleMenu = {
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
        <!-- список драг + світч + тайтл + 3 крапки -->
        <v-card class="ma-2" width="240" height="fit-content">
          <v-list class="text-uppercase s-list" max-height="144">
            <v-list-item>
              <template #prepend>
                <v-icon>mdi-drag-vertical</v-icon>
                <v-switch class="ml-3" density="compact" />
              </template>
              Тайтл 1
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon>mdi-drag-vertical</v-icon>
                <v-switch class="ml-3" density="compact" />
              </template>
              Тайтл 2
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon>mdi-drag-vertical</v-icon>
                <v-switch class="ml-3" density="compact" />
              </template>
              Тайтл 3
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
            <v-list-item>
              <template #prepend>
                <v-icon>mdi-drag-vertical</v-icon>
                <v-switch class="ml-3" density="compact" />
              </template>
              Тайтл 4
              <template #append>
                <v-icon size="24">mdi-dots-vertical</v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
    `
  }),
  name: 'controlsList (Drag & Switch & Title & Menu)',
  parameters: {
    docs: { source: { code: VListControlsDragSwitchTitleMenu, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AvatarTitle = {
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
    `
  }),
  name: 'avatarList (Avatar & Title)',
  parameters: {
    docs: { source: { code: VListAvatarTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AvatarSwitchTitle = {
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
    `
  }),
  name: 'avatarList (Switch & Avatar & Title)',
  parameters: {
    docs: { source: { code: VListAvatarSwitchTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AvatarTitleSubtitle = {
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
    `
  }),
  name: 'avatarList (Avatar & Title & Subtitle)',
  parameters: {
    docs: { source: { code: VListAvatarTitleSubtitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AvatarSwitchTitleSubtitle = {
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
    `
  }),
  name: 'avatarList (Switch & Avatar & Title & Subtitle)',
  parameters: {
    docs: { source: { code: VListAvatarSwitchTitleSubtitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const AvatarSwitchTitleSubtitleMenu = {
  render: (args) => ({
    components: {
      VListAvatarSwitchTitleSubtitleMenu
    },
    template: `
        <VListAvatarSwitchTitleSubtitleMenu />
    `
  }),
  name: 'avatarHoverList (Switch & Avatar & Title & Subtitle & Hover menu)',
  parameters: {
    docs: { source: { code: VListAvatarSwitchTitleSubtitleMenuExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const IconGroupExpansionList = {
  render: (args) => ({
    components: { VCard, VCard, VCardTitle, VCardText, VList, VListGroup, VListItem, VIcon, VBtn },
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
              <v-list class="s-list">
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
      </div>
    `
  }),
  name: 'expansionList (IconGroup)',
  parameters: {
    docs: { source: { code: VListExpasionGroupIcons, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const GroupExpansionList = {
  render: (args) => ({
    components: { VCard, VCard, VCardTitle, VCardText, VList, VListGroup, VListItem, VIcon, VBtn },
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
              <v-list class="s-list">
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

      </div>
    `
  }),
  name: 'expansionList (Group)',
  parameters: {
    docs: { source: { code: VListExpasionGroup, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ExpansionsListWithoutCardTitle = {
  render: (args) => ({
    components: { VCard, VCard, VCardTitle, VCardText, VList, VListGroup, VListItem, VIcon, VBtn },
    setup() {
      const toggle = ref(false)
      return { toggle }
    },
    template: `
       <div class="d-flex">
       
        <v-card class="mx-4" width="320" height="fit-content">
          <v-card-text class="pa-0">
            <v-list class="s-list">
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
  name: 'expansionList (Without CardTitle)',
  parameters: {
    docs: { source: { code: VListExpasionWithoutCardTitle, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const SwitchListInForm = {
  render: (args) => ({
    components: { SForm, VBtn, VList, VListItem, VSwitch, VRadioGroup, VRadio },
    template: `
      <s-form title="Тайтл" cardTextClass="pa-0" width="220" height="266" variant="edit">
        <template #activator="{ props }">
          <s-btn v-bind="props" width="260" prepend-icon="mdi-toggle-switch-off-outline">Світч-список у формі</s-btn>
        </template>
        <v-list class="text-uppercase text-truncate s-list">
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-1" density="compact" />
            </template>
            Тайтл 1
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-1" density="compact" />
            </template>
            Тайтл 2
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-1" density="compact" />
            </template>
            Тайтл 3
          </v-list-item>
          <v-list-item>
            <template #prepend>
              <v-switch class="ml-2 mr-1" density="compact" />
            </template>
            Тайтл 4
          </v-list-item>
        </v-list>
      </s-form>
    `
  }),
  name: 'switchList in Form',
  parameters: {
    docs: { source: { code: VListFormSwitch, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const RadioListInForm = {
  render: (args) => ({
    components: { SForm, VBtn, VList, VListItem, VSwitch, VRadioGroup, VRadio },
    template: `
      <s-form title="Тайтл" cardTextClass="pa-0" width="220" height="262" variant="edit">
        <template #activator="{ props }">
          <s-btn v-bind="props" width="260" prepend-icon="mdi-radiobox-marked">Радіо-список у формі</s-btn>
        </template>
        <v-list class="text-uppercase text-truncate s-list">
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
    `
  }),
  name: 'radioList in Form',
  parameters: {
    docs: { source: { code: VListFormRadio, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
