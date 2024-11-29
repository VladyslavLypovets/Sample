<script setup>

  import { ref, computed } from 'vue'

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

</script>

<template>

  <v-text-field
    ref="field"
    v-model="inputValue"
    label="Розумне поле"
    :rules="rules"
    :hint="messages.length === 0 || !messages.some((msg) => msg.color === 'text-warning' || msg.color === 'text-success') ? hint : ''"
    validate-on="submit"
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

</template>