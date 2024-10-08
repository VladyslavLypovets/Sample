import { VCard, VList, VListItem, VListItemSubtitle, VIcon } from 'vuetify/lib/components/index.mjs'
import VListSimple from './examples/VList-simple.vue?raw'
import VListIconSlots from './examples/VList-icon-slots.vue?raw'

export default {
  title: 'SLON/MENUS & LISTS/v-list',
  component: VList,
  subcomponents: { VCard, VListItem, VListItemSubtitle, VIcon }
}

export const Simple = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle },
    template: `
      <div class="d-flex">
        <v-card class="mx-2" width="120" height="fit-content">
          <v-list class="s-list text-uppercase">
            <v-list-item>Тайтл 1</v-list-item>
            <v-list-item>Тайтл 2</v-list-item>
            <v-list-item>Тайтл 3</v-list-item>
          </v-list>
        </v-card>
        <v-card class="mx-2" width="120" height="fit-content">
          <v-list class="s-list">
            <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1" />
            <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2" />
            <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3" />
          </v-list>
        </v-card>
        <v-card class="mx-2" width="160" height="fit-content">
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
  name: 'simple lists',
  parameters: {
    docs: { source: { code: VListSimple, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const IconAndSlots = {
  render: (args) => ({
    components: { VCard, VList, VListItem, VListItemSubtitle, VIcon },
    template: `
      <div class="d-flex">
        <v-card class="mx-2" width="180" height="fit-content">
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

        <v-card class="mx-2" width="180" height="fit-content">
          <v-list class="s-list text-uppercase">
            <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
              <template #prepend>
                <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
              </template>
            </v-list-item>
            <v-list-item title="Тайтл 2" subtitle="Сабтайтл 3">
              <template #prepend>
                <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
              </template>
            </v-list-item>
            <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3">
              <template #prepend>
                <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>

        <v-card class="mx-2" width="170" height="fit-content">
          <v-list class="s-list" max-height="144">
            <v-list-item title="Тайтл 1" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
              </template>
            </v-list-item>
            <v-list-item title="Тайтл 2" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
              </template>
            </v-list-item>
            <v-list-item title="Тайтл 3" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
              </template>
            </v-list-item>
            <v-list-item title="Тайтл 4" append-icon="mdi-chevron-right">
              <template #prepend>
                <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-4-box-outline </v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>

        <v-card class="mx-2" width="170" height="fit-content">
          <v-list class="s-list">
            <v-list-item title="Тайтл 1" append-icon="mdi-dots-vertical">
              <template #prepend>
                <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
              </template>
            </v-list-item>
            <v-list-item title="Тайтл 2" append-icon="mdi-dots-vertical">
              <template #prepend>
                <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
              </template>
            </v-list-item>
            <v-list-item title="Тайтл 3" append-icon="mdi-dots-vertical">
              <template #prepend>
                <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>

        <v-card class="mx-2" width="200" height="fit-content">
          <v-list class="s-list">
            <v-list-item title="Тайтл 1" append-icon="mdi-dots-vertical">
              <template #prepend>
                <v-icon size="32"> mdi-drag-vertical </v-icon>
                <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
              </template>
            </v-list-item>
            <v-list-item title="Тайтл 2" append-icon="mdi-dots-vertical">
              <template #prepend>
                <v-icon size="32"> mdi-drag-vertical </v-icon>
                <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
              </template>
            </v-list-item>
            <v-list-item title="Тайтл 3" append-icon="mdi-dots-vertical">
              <template #prepend>
                <v-icon size="32"> mdi-drag-vertical </v-icon>
                <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </div>
    `
  }),
  name: 'list with icon & slots',
  parameters: {
    docs: { source: { code: VListIconSlots, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
