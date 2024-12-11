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
         <v-card width="600" height="500" class="position-relative">
            <v-speed-dial location="top center" transition="fade-transition">
               <template v-slot:activator="{ props: activatorProps }">
                  <div class="position-absolute" style="bottom: 20px; right: 20px;">
                     <v-btn color="primary" v-bind="activatorProps" :icon="activatorProps['aria-expanded'] === 'false' ? 'mdi-menu' : 'mdi-close'"></v-btn>
                  </div>
               </template>
               <v-btn key="1" color="primary" icon="mdi-numeric-1-box-outline"></v-btn>
               <v-btn key="2" color="primary" icon="mdi-numeric-2-box-outline"></v-btn>
               <v-btn key="3" color="primary" icon="mdi-numeric-3-box-outline"></v-btn>
               <v-btn key="4" color="primary" icon="mdi-numeric-4-box-outline"></v-btn>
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