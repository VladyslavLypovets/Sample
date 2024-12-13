<script setup>

  import { ref, computed, useTemplateRef } from 'vue'

  const field = useTemplateRef('field') // посилання на поле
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

</script>

<template>

  <s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="default">
    <!-- шаблон для активатора -->
    <template #activator="{ props }">
      <s-btn v-bind="props">Форма</s-btn>
    </template>

    <!--контейнер вмісту форми -->
    <div>
      <v-text-field
        ref="field"
        v-model="inputValue"
        label="Розумне поле"
        :rules="rules"
        :hint="messages.length === 0 || !messages.some((msg) => msg.color === 'text-warning' || msg.color === 'text-success') ? hint : ''"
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

</template>
