import {VContainer, VFab} from 'vuetify/lib/components/index.mjs'
import SSearchField from '@/components/SSearchField.vue'
import {useVirtualKeyboard} from '@/composables/useVirtualKeyboard'
import {ref} from 'vue'
import CloseKeyboardExample from './examples/CloseKeyboardExample.vue?raw'

export default {
  title: 'SLON/BUTTONS/close-keyboard-btn',
  subcomponents: [VContainer, SSearchField, VFab]
}

export const Example = {
  render: (args) => ({
    components: { VContainer, SSearchField, VFab },
    setup() {
        const model = ref('')
        const isSearchFocused = ref(false)

        function getStyle() {
            const height = useVirtualKeyboard()?.height?.value || 330
            return `bottom: ${height + 20}px; right: 20px;`
        }
        return { args, isSearchFocused, getStyle, model }
    },
    template: `
      <v-container width="100%" height="400px">
            <s-search-field
                max-width="24ch"
                @focus="isSearchFocused = true"
                @blur="isSearchFocused = false"
                v-model="model"
            />
            <div class="d-md-none d-block position-fixed"
              :style="getStyle()"
              v-if="isSearchFocused"
            > 
                <v-fab class="mb-4" icon="mdi-keyboard-close"></v-fab>
            </div>
      </v-container>
    `
  }),
  name: 'Example',
  parameters: {
    docs: { source: { code: CloseKeyboardExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'mobile1' }
  }
}
