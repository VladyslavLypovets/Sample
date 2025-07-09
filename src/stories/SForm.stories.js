import SForm from '@/components/SForm.vue'
import { VTextField, VBtn } from 'vuetify/lib/components/index.mjs'
import SFormVariants from './examples/SForm-variants.vue?raw'
import SFormTitleOff from './examples/SForm-titleoff.vue?raw'

export default {
  title: 'SLON/WRAPPERS/s-form',
  component: SForm,
  subcomponents: { VBtn, VTextField }
}

export const Desktop = {
  render: (args) => ({
    components: { SForm, VBtn, VTextField },
    setup() {
      return { args }
    },
    template: `
      <SForm v-bind="args">
        <template #activator="{ props }">
          <s-btn v-bind="props" width="200">Відобразити форму</s-btn>
        </template>
        <v-text-field
          label="Поле"
          :rules="[
            (v) => !!v || 'Введіть значення',
          ]">
        </v-text-field>
      </SForm>
    `
  }),
  name: 'Desktop',
  args: {
    title: 'Приклад форми',
    variant: 'default',
    titleOff: false,
    hideCloseIcon: false,
    width: 600,
    height: 520
  },
  argTypes: {
    variant: {
      type: 'enum',
      control: 'select',
      options: [
        'default',
        'submit',
        'add',
        'save',
        'close',
        'send',
        'edit',
        'confirm',
        'warning',
        'time',
        'date',
        'merge-contacts',
        'select-actions'
      ]
    }
  },
  parameters: {
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Desktop,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}

export const Variants = {
  render: (args) => ({
    components: { SForm, VBtn, VTextField },
    setup() {
      return { args }
    },
    template: `
    <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;">

      <!-- обгортка s-form (варіанти: default, save, add, send, submit, close, edit, warning, confirm ) -->
      <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="default">
        
        <!-- шаблон для активатора -->
        <template #activator="{ props }">
          <s-btn v-bind="props" prepend-icon="mdi-check" width="160" color="success">Default</s-btn>
        </template>

        <!--контейнер вмісту форми -->
        <div>
          <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
          <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
      </div>

      </s-form>

      <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="save">
        <template #activator="{ props }">
          <s-btn v-bind="props" prepend-icon="mdi-content-save" width="160" color="success">Save</s-btn>
        </template>
        <div>
          <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
          <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
        </div>
      </s-form>

      <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="add">
        <template #activator="{ props }">
          <s-btn v-bind="props" prepend-icon="mdi-plus" width="160" color="success">Add</s-btn>
        </template>
        <div>
          <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
          <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
        </div>
      </s-form>      

      <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="send">
        <template #activator="{ props }">
          <s-btn v-bind="props" prepend-icon="mdi-send" width="160" color="success">Send</s-btn>
        </template>
        <div>
          <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
          <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
        </div>
      </s-form>     
      
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-start;" class="mt-4">

      <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="submit">
        <template #activator="{ props }">
          <s-btn v-bind="props" prepend-icon="mdi-check" width="160" color="primary">Submit</s-btn>
        </template>
        <div>
          <v-text-field label="Поле"></v-text-field>
          <v-text-field label="Поле"></v-text-field>
        </div>
      </s-form>

      <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="close">
        <template #activator="{ props }">
          <s-btn v-bind="props" prepend-icon="mdi-close" width="160" color="primary">Close</s-btn>
        </template>
        <div>
          <v-text-field label="Поле"></v-text-field>
          <v-text-field label="Поле"></v-text-field>
        </div>
      </s-form>
      
      <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="edit">
        <template #activator="{ props }">
          <s-btn v-bind="props" prepend-icon="mdi-content-save" width="160" color="success">Edit</s-btn>
        </template>
        <div>
          <v-text-field label="Поле"></v-text-field>
          <v-text-field label="Поле"></v-text-field>
        </div>
      </s-form>
      
      <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="warning">
        <template #activator="{ props }">
          <s-btn v-bind="props" prepend-icon="mdi-check" width="160" color="warning">Warning</s-btn>
        </template>
        <div>
          <v-text-field label="Поле"></v-text-field>
          <v-text-field label="Поле"></v-text-field>
        </div>
      </s-form>      

    </div>

    `
  }),
  name: 'Variants',
  parameters: {
    docs: { source: { code: SFormVariants, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const TitleOff = {
  render: (args) => ({
    components: { SForm, VBtn, VTextField },
    setup() {
      return { args }
    },
    template: `

    <!-- обгортка s-form (варіанти: default, save, add, send, submit, close, edit, warning, confirm ) -->
    <s-form cardTextClass="pa-2 ma-2" width="600" height="auto" variant="submit" titleOff>
      
      <!-- шаблон для активатора -->
      <template #activator="{ props }">
        <s-btn v-bind="props" prepend-icon="mdi-head-minus-outline" width="160">TitleOff</s-btn>
      </template>

      <!--контейнер вмісту форми -->
      <div>
        <v-text-field label="Поле"></v-text-field>
        <v-text-field label="Поле"></v-text-field>
    </div>

    </s-form>

    `
  }),
  name: 'TitleOff',
  parameters: {
    docs: { source: { code: SFormTitleOff, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
