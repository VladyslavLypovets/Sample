import { VCard, VList, VListItem, VListItemSubtitle } from 'vuetify/lib/components/index.mjs'
import VListSimple from './examples/VList-simple.vue?raw'

export default {
  title: 'SLON/MENUS & LISTS/v-list',
  component: VList,
  subcomponents: { VCard, VListItem, VListItemSubtitle }
}

export const Default = {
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