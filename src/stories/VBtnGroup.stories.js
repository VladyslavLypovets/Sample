import SBtnGroup from '@/components/SBtnGroup.vue'
import SBtn from '@/components/SBtn.vue'
import { VBtn, VBtnGroup, VTooltip, VContainer, VIcon, VDivider } from 'vuetify/lib/components/index.mjs'
import VBtnGroupHorizontal from './examples/VBtnGroup-horizontal.vue?raw'
import VBtnGroupVertical from './examples/VBtnGroup-vertical.vue?raw'

export default {
  title: 'SLON/BUTTONS/v-btn-group',
  component: SBtnGroup,
  subcomponents: { VBtn, VBtnGroup, VTooltip, VContainer, VIcon, VDivider, SBtn }
}

export const HorizontalGroup = {
  render: (args) => ({
    components: { VBtn, VBtnGroup, SBtnGroup, SBtn, VTooltip, VContainer },
    setup() {
      return { args }
    },
    template: `
    <!-- горизонтальна група кнопок (висота регулюється у контейнері) -->
    <v-container height="200">
      <!-- дод.класи для рамок: border-t, border-b, border-s, border-e -->
      <v-btn-group divided class="fill-height">

        <v-tooltip>
          <template #activator="{ props }">
            <v-btn v-bind="props" icon="mdi-numeric-1-circle-outline"></v-btn>
          </template>
          <span>Підказка 1</span>
        </v-tooltip>

        <v-tooltip>
          <template #activator="{ props }">
            <v-btn v-bind="props" icon="mdi-numeric-2-circle-outline"></v-btn>
          </template>
          <span>Підказка 2</span>
        </v-tooltip>

        <v-tooltip>
          <template #activator="{ props }">
            <v-btn v-bind="props" icon="mdi-numeric-3-circle-outline"></v-btn>
          </template>
          <span>Підказка 3</span>
        </v-tooltip>
        
      </v-btn-group>
    </v-container>
    `
  }),
  name: 'HorizontalGroup',
  parameters: {
    docs: { source: { code: VBtnGroupHorizontal, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const HorizontalGroup2 = {
  render: (args) => ({
    components: { VBtn, VBtnGroup, SBtnGroup, SBtn, VTooltip, VContainer },
    setup() {
      return { args }
    },
    template: `
    <!-- горизонтальна група кнопок (висота регулюється у контейнері) -->
    <v-container height="300">
      <!-- дод.класи для рамок: border-t, border-b, border-s, border-e -->
      <v-btn-group divided class="fill-height">

        <v-tooltip>
          <template #activator="{ props }">
            <s-btn2 v-bind="props" icon="mdi-numeric-1-circle-outline" class="fill-height"></s-btn2>
          </template>
          <span>Підказка 1</span>
        </v-tooltip>

        <v-tooltip>
          <template #activator="{ props }">
            <s-btn2 v-bind="props" icon="mdi-numeric-2-circle-outline" class="fill-height"></s-btn2>
          </template>
          <span>Підказка 2</span>
        </v-tooltip>

        <v-tooltip>
          <template #activator="{ props }">
            <s-btn2 v-bind="props" icon="mdi-numeric-3-circle-outline" class="fill-height"></s-btn2>
          </template>
          <span>Підказка 3</span>
        </v-tooltip>
        
      </v-btn-group>
    </v-container>
    `
  }),
  name: 'HorizontalGroup2',
  parameters: {
    docs: { source: { code: VBtnGroupHorizontal, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const VerticalGroup = {
  render: (args) => ({
    components: { VBtn, VBtnGroup, SBtnGroup, SBtn, VTooltip, VContainer, VDivider },
    setup() {
      return { args }
    },
    template: `
      <!-- вертикальна група кнопок (ширина регулюється у контейнері) -->
      <!-- дод.класи для рамок: border-t, border-b, border-s, border-e -->
      <v-container width="100">

        <v-tooltip location="end">
          <template #activator="{ props }">
            <v-btn variant="text" block v-bind="props" icon="mdi-numeric-1-circle-outline"></v-btn>
          </template>
          <span>Підказка 1</span>
        </v-tooltip>

        <v-divider />

        <v-tooltip location="end">
          <template #activator="{ props }">
            <v-btn variant="text" block v-bind="props" icon="mdi-numeric-2-circle-outline"></v-btn>
          </template>
          <span>Підказка 2</span>
        </v-tooltip>

        <v-divider />

        <v-tooltip location="end">
          <template #activator="{ props }">
            <v-btn variant="text" block v-bind="props" icon="mdi-numeric-3-circle-outline"></v-btn>
          </template>
          <span>Підказка 3</span>
        </v-tooltip>

        <v-divider />

        <v-tooltip location="end">
          <template #activator="{ props }">
            <v-btn variant="text" block v-bind="props" icon="mdi-numeric-4-circle-outline"></v-btn>
          </template>
          <span>Підказка 4</span>
        </v-tooltip>

        <v-divider />

        <v-tooltip location="end">
          <template #activator="{ props }">
            <v-btn variant="text" block v-bind="props" icon="mdi-numeric-5-circle-outline"></v-btn>
          </template>
          <span>Підказка 5</span>
        </v-tooltip>

      </v-container>
    `
  }),
  name: 'VerticalGroup',
  parameters: {
    docs: { source: { code: VBtnGroupVertical, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const VerticalGroup2 = {
  render: (args) => ({
    components: { VBtn, VBtnGroup, SBtnGroup, SBtn, VTooltip, VContainer, VDivider },
    setup() {
      return { args }
    },
    template: `
      <!-- вертикальна група кнопок (ширина регулюється у контейнері) -->
      <!-- дод.класи для рамок: border-t, border-b, border-s, border-e -->
      <v-container width="100">

        <v-tooltip location="end">
          <template #activator="{ props }">
            <s-btn2 variant="text" block v-bind="props" icon="mdi-numeric-1-circle-outline"></s-btn2>
          </template>
          <span>Підказка 1</span>
        </v-tooltip>

        <v-divider />

        <v-tooltip location="end">
          <template #activator="{ props }">
            <s-btn2 variant="text" block v-bind="props" icon="mdi-numeric-2-circle-outline"></s-btn2>
          </template>
          <span>Підказка 2</span>
        </v-tooltip>

        <v-divider />

        <v-tooltip location="end">
          <template #activator="{ props }">
            <s-btn2 variant="text" block v-bind="props" icon="mdi-numeric-3-circle-outline"></s-btn2>
          </template>
          <span>Підказка 3</span>
        </v-tooltip>

        <v-divider />

        <v-tooltip location="end">
          <template #activator="{ props }">
            <s-btn2 variant="text" block v-bind="props" icon="mdi-numeric-4-circle-outline"></s-btn2>
          </template>
          <span>Підказка 4</span>
        </v-tooltip>

        <v-divider />

        <v-tooltip location="end">
          <template #activator="{ props }">
            <s-btn2 variant="text" block v-bind="props" icon="mdi-numeric-5-circle-outline"></s-btn2>
          </template>
          <span>Підказка 5</span>
        </v-tooltip>

      </v-container>
    `
  }),
  name: 'VerticalGroup2',
  parameters: {
    docs: { source: { code: VBtnGroupVertical, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}





