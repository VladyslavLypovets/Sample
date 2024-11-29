import { VTextField } from 'vuetify/lib/components/index.mjs'
import VMessagesSmartField from './examples/VMessages-SmartField.vue?raw'
import VMessagesSmartFieldInForm from './examples/VMessages-SmartFieldInForm.vue?raw'
import { ref, computed, useTemplateRef } from 'vue'
import SForm from '@/components/SForm.vue'
import SBtn from '@/components/SBtn.vue'

export default {
  title: 'SLON/INPUTS/v-messages',
  component: VTextField
}

export const SmartField = {
  render: (args) => ({
    components: { VTextField },
    setup() {
      const inputValue = ref('') // вхідне значення
      const messages = ref([]) // масив для динамічних повідомлень (warnings, success)
      const hint = ref("Введіть 'а', 'б', 'в', 'г'") // текст підказки (hint)

      // правила валідації (validation rules)
      const rules = computed(() => [
        (v) => v !== 'а' || "Помилка: введено 'а'", // не можна вводити "а"
        (v) => v !== 'б' || "Помилка: введено 'б'" // не можна вводити "б"
      ])

      // логіка для показу підказки (hint)
      const showHint = computed(() => {
        return (
          messages.value.length === 0 ||
          !messages.value.some(
            (msg) => msg.color === 'warning--text' || msg.color === 'success--text'
          )
        )
      })

      // обробка події blur (втрата фокусу)
      const handleBlur = () => {
        messages.value = [] // очищення попередніх повідомлень

        // логіка для попереджень та успіхів (warnings, success "в" і "г")
        if (inputValue.value === 'в') {
          messages.value.push({
            text: "Попередження: введено 'в'",
            color: 'text-warning' // попередження
          })
        } else if (inputValue.value === 'г') {
          messages.value.push({
            text: "Успіх: введено 'г'",
            color: 'text-success' // успіх
          })
        }
      }

      return {
        inputValue,
        messages,
        hint,
        rules,
        showHint,
        args,
        handleBlur
      }
    },
    template: `
      <v-text-field
        v-model="inputValue"
        label="Розумне поле"
        :rules="rules"
        :hint="messages.length === 0 || !messages.some(msg => msg.color === 'text-warning' || msg.color === 'text-success') ? hint : ''"
        validate-on="blur"
        @blur="handleBlur"
      >
        <template v-slot:details>
          <!-- виведення повідомлень в слоті details -->
          <div class="position-absolute">
            <div
              class="s-messages-custom"
              v-for="(msg, index) in messages"
              :key="index"
              :class="msg.color"
            >
              {{ msg.text?.toLowerCase() }}
            </div>
          </div>
        </template>
      </v-text-field>
    `
  }),
  name: 'Smart Field',
  parameters: {
    docs: { source: { code: VMessagesSmartField, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const SmartFieldInForm = {
  render: (args) => ({
    components: { VTextField, SForm, SBtn },
    setup() {
      const field = useTemplateRef('field') // посилання на поле
      const inputValue = ref('') // вхідне значення
      const messages = ref([]) // масив для динамічних повідомлень (warnings, success)
      const hint = ref("Введіть 'а', 'б', 'в', 'г'") // текст підказки (hint)

      // правила валідації (validation rules)
      const rules = computed(() => [
        (v) => v !== 'а' || "Помилка: введено 'а'", // Не можна вводити "а"
        (v) => v !== 'б' || "Помилка: введено 'б'" // Не можна вводити "б"
      ])

      // логіка для показу підказки (hint)
      const showHint = computed(() => {
        return (
          messages.value.length === 0 ||
          !messages.value.some(
            (msg) => msg.color === 'warning--text' || msg.color === 'success--text'
          )
        )
      })

      // функція скидування поля у стані помилки
      function resetValidation() {
        field.value.resetValidation()
      }

      // обробка події blur (втрата фокусу)
      const handleBlur = () => {
        messages.value = [] // очищення попередніх повідомлень

        // логіка для попереджень та успіхів (warnings, success "в" і "г")
        if (inputValue.value === 'в') {
          messages.value.push({
            text: "Попередження: введено 'в'",
            color: 'text-warning' // попередження
          })
        } else if (inputValue.value === 'г') {
          messages.value.push({
            text: "Успіх: введено 'г'",
            color: 'text-success' // успіх
          })
        }
      }

      return {
        inputValue,
        messages,
        hint,
        rules,
        showHint,
        args,
        resetValidation,
        handleBlur
      }
    },
    template: `
    <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="520" variant="default">
      
      <!-- шаблон для активатора -->
      <template #activator="{ props }">
        <s-btn v-bind="props">Розумне поле у формі</s-btn>
      </template>

      <!--контейнер вмісту форми -->
      <div>
        <v-text-field
          ref="field"
          v-model="inputValue"
          label="Розумне поле"
          :rules="rules"
          :hint="messages.length === 0 || !messages.some(msg => msg.color === 'text-warning' || msg.color === 'text-success') ? hint : ''"
          validate-on="submit"
          @focus="resetValidation"
          @blur="handleBlur"
        >
          <template v-slot:details>
            <!-- виведення повідомлень в слоті details -->
            <div class="position-absolute">
              <div
                class="s-messages-custom"
                v-for="(msg, index) in messages"
                :key="index"
                :class="msg.color"
              >
                {{ msg.text?.toLowerCase() }}
              </div>
            </div>
          </template>
        </v-text-field>
      </div>

    </s-form>
    `
  }),
  name: 'SmartFieldInForm',
  parameters: {
    docs: { source: { code: VMessagesSmartFieldInForm, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
