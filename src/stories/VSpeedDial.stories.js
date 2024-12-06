import { VSpeedDial, VFab, VBtn, VContainer, VCard, VIcon } from "vuetify/lib/components/index.mjs";
import VSpeedDialDefault from "./examples/VSpeedDial.vue?raw";

export default {
   title: 'SLON/BUTTONS/v-speed-dial',
   component: VSpeedDial,
}

export const Default = {
   render: (args) => ({
      components: { VSpeedDial, VFab, VBtn, VContainer, VCard, VIcon },
      setup() {
         return { args }
      },
      template: `
         <v-card width="600" height="500">
            <v-speed-dial location="bottom right" class="mb-4 me-4">
               <template v-slot:activator="{ props: activatorProps }">
                  <v-fab absolute app v-bind="activatorProps" icon="mdi-menu">
                  </v-fab>
               </template>
               <v-fab key="1" icon="mdi-numeric-1-box-outline" class="my-6"></v-fab>
               <v-fab key="2" icon="mdi-numeric-2-box-outline" class="my-6"></v-fab>
               <v-fab key="3" icon="mdi-numeric-3-box-outline" class="my-6"></v-fab>
               <v-fab key="4" icon="mdi-numeric-4-box-outline" class="my-6"></v-fab>
            </v-speed-dial>
         </v-card>
      `
   }),

   name: 'Default',
   parameters: {
      docs: { source: { code: VSpeedDialDefault, format: true, language: 'html' } },
      viewport: { defaultViewport: 'responsive' }
   }
}