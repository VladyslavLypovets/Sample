import { VTextField } from "vuetify/lib/components/index.mjs"
import VMessagesDefault from "./examples/VMessages-default.vue?raw"

export default {
  title: 'SLON/INPUTS/v-messages',
  component: VTextField,
}

export const Default = {
  render: (args) => ({
    components: {VTextField},
    setup() {
      return { args }
    },
    template: `

    <v-text-field
      v-model="inputValue"
      label="Введіть текст"
      hint="Підказка при вводі тексту"
      :rules="[validateInput]"
      validate-on="lazy"
      @blur="validateManually"
    />


    `
  //   <div class="d-flex">
  //   <v-text-field class="ma-2" label="Підказка" hint="текст підказки" max-width="200"></v-text-field>
  //   <v-text-field class="ma-2" label="Успіх" messages="текст успіху" max-width="200">
  //     <template #message="{ message }">
  //       <span class="text-success">{{ message }}</span>
  //     </template>
  //   </v-text-field>
  //   <v-text-field class="ma-2" label="Попередження" messages="текст попередженя" max-width="200">
  //     <template #message="{ message }">
  //       <span class="text-warning">{{ message }}</span>
  //     </template>
  //   </v-text-field>
  //   <v-text-field class="ma-2" label="Помилка" error-messages="текст помилки" max-width="200"></v-text-field>
  // </div>

  }),
  name: 'Example',
  parameters: {
    docs: { source: { code: VMessagesDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}