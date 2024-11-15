import { VFab } from "vuetify/lib/components/index.mjs";
import VFabDefault from "./examples/VFab-default.vue?raw";

export default {
   title: 'SLON/BUTTONS/v-fab',
   component: VFab,
}

export const Default = {
   render: (args) => ({
      components: { VFab },
      setup() {
         return { args }
      },
      template: `
        <v-fab icon="mdi-plus"></v-fab>
      `
   }),
   name: 'Default',
   parameters: {
      docs: { source: { code: VFabDefault, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
   }
}