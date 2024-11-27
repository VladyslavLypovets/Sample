<template>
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
</template>

<script>
import { ref, computed } from 'vue';

export default {
  setup() {
      const inputValue = ref(''); // вхідне значення
      const messages = ref([]); // масив для динамічних повідомлень
      const hint = ref("Введіть 'а', 'б', 'в', 'г'"); // текст підказки

      // Правила валідації
      const rules = computed(() => [
        v => v !== 'а' || "Помилка: введено 'а'", // Не можна вводити "а"
        v => v !== 'б' || "Помилка: введено 'б'", // Не можна вводити "б"
      ]);

      // Логіка для показу підказки
      const showHint = computed(() => {
        return (
          messages.value.length === 0 ||
          !messages.value.some(
            msg => msg.color === 'warning--text' || msg.color === 'success--text'
          )
        );
      });

      // Обробка події blur (втрата фокусу)
      const handleBlur = () => {
        messages.value = []; // очищення попередніх повідомлень

        // Логіка для "в" і "г"
        if (inputValue.value === 'в') {
          messages.value.push({
            text: "Попередження: введено 'в'",
            color: 'text-warning', // Попередження
          });
        } else if (inputValue.value === 'г') {
          messages.value.push({
            text: "Успіх: введено 'г'",
            color: 'text-success', // Успіх
          });
        }
      };

      return {
        inputValue,
        messages,
        hint,
        rules,
        showHint,
        args,
        handleBlur,
      };
    }
  }
</script>