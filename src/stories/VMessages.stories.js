import { VTextField } from 'vuetify/lib/components/index.mjs'
import VMessagesErrorWarningSuccessHint from './examples/VMessages-ErrorWarningSuccessHint.vue?raw'
import { ref, computed, useTemplateRef } from 'vue'
import SForm from '@/components/SForm.vue'
import SBtn from '@/components/SBtn.vue'

export default {
  title: 'SLON/INPUTS/v-messages',
  component: VTextField
}

export const ErrorWarningSuccessHint = {
  render: (args) => ({
    components: { VTextField },
    setup() {
      const inputValue = ref('') // вхідне значення
      const messages = ref([]) // масив для динамічних повідомлень
      const hint = ref("Введіть 'а', 'б', 'в', 'г'") // текст підказки

      // Правила валідації
      const rules = computed(() => [
        (v) => v !== 'а' || "Помилка: введено 'а'", // Не можна вводити "а"
        (v) => v !== 'б' || "Помилка: введено 'б'" // Не можна вводити "б"
      ])

      // Логіка для показу підказки
      const showHint = computed(() => {
        return (
          messages.value.length === 0 ||
          !messages.value.some(
            (msg) => msg.color === 'warning--text' || msg.color === 'success--text'
          )
        )
      })

      // Обробка події blur (втрата фокусу)
      const handleBlur = () => {
        messages.value = [] // очищення попередніх повідомлень

        // Логіка для "в" і "г"
        if (inputValue.value === 'в') {
          messages.value.push({
            text: "Попередження: введено 'в'",
            color: 'text-warning' // Попередження
          })
        } else if (inputValue.value === 'г') {
          messages.value.push({
            text: "Успіх: введено 'г'",
            color: 'text-success' // Успіх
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
        label="РОБОТА ЗІ СЛОТ DETAILS"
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
  name: 'Error Warning Success Hint',
  parameters: {
    docs: { source: { code: VMessagesErrorWarningSuccessHint, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const ErrorWarningSuccessHintForm = {
  render: (args) => ({
    components: { VTextField, SForm, SBtn },
    setup() {
      const field = useTemplateRef('field')
      const inputValue = ref('') // вхідне значення
      const messages = ref([]) // масив для динамічних повідомлень
      const hint = ref("Введіть 'а', 'б', 'в', 'г'") // текст підказки

      // Правила валідації
      const rules = computed(() => [
        (v) => v !== 'а' || "Помилка: введено 'а'", // Не можна вводити "а"
        (v) => v !== 'б' || "Помилка: введено 'б'" // Не можна вводити "б"
      ])

      // Логіка для показу підказки
      const showHint = computed(() => {
        return (
          messages.value.length === 0 ||
          !messages.value.some(
            (msg) => msg.color === 'warning--text' || msg.color === 'success--text'
          )
        )
      })

      function resetValidation() {
        field.value.resetValidation()
      }

      // Обробка події blur (втрата фокусу)
      const handleBlur = () => {
        messages.value = [] // очищення попередніх повідомлень

        // Логіка для "в" і "г"
        if (inputValue.value === 'в') {
          messages.value.push({
            text: "Попередження: введено 'в'",
            color: 'text-warning' // Попередження
          })
        } else if (inputValue.value === 'г') {
          messages.value.push({
            text: "Успіх: введено 'г'",
            color: 'text-success' // Успіх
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
        <s-btn v-bind="props">Форма</s-btn>
      </template>

      <!--контейнер вмісту форми -->
      <div>
        <v-text-field
          ref="field"
          v-model="inputValue"
          label="РОБОТА ЗІ СЛОТ DETAILS"
          :rules="rules"
          :hint="messages.length === 0 || !messages.some(msg => msg.color === 'text-warning' || msg.color === 'text-success') ? hint : ''"
          validate-on="submit"
          maxWidth="24ch"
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
  name: 'Error Warning Success Hint Form',
  parameters: {
    docs: { source: { code: VMessagesErrorWarningSuccessHint, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}
