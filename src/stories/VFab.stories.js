import { VFab, VCard } from "vuetify/lib/components/index.mjs";
import VFabDefault from "./examples/VFab.vue?raw";

export default {
   title: 'SLON/BUTTONS/v-fab',
   component: VFab, VCard
}

export const Default = {
   render: (args) => ({
      components: { VFab, VCard },
      setup() {
         return { args }
      },
      template: `
         <v-card width="600" height="300" class="position-relative">
            <v-fab class="mb-4" absolute app location="bottom end" icon="mdi-plus"></v-fab>
         </v-card>
      `
   }),
   name: 'Default',
   parameters: {
      docs: { source: { code: VFabDefault, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
   }
}