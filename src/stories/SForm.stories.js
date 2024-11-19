import SForm from '@/components/SForm.vue'
import SBtn from '@/components/SBtn.vue'
import { VTextField } from 'vuetify/lib/components/index.mjs'

export default {
  title: 'SLON/WRAPPERS/s-form',
  component: SForm,
  subcomponents: { SBtn, VTextField }
}

export const Default = {
  render: (args) => ({
    components: { SForm, SBtn, VTextField },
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
          variant="underlined"
          :rules="[
            (v) => !!v || 'введіть значення',
          ]"
          ></v-text-field
        >
      </SForm>
    `
  }),
  name: 'Default',
  args: {
    title: 'Приклад форми',
    variant: 'default',
    titleOff: false,
    hideCloseIcon: false,
    width: 600,
    height: 700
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
        'date'
      ]
    }
  },
  parameters: {
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Mobile = {
  ...Default,
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}
