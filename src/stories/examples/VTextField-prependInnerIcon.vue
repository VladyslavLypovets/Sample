<v-text-field
    label="Передня іконка"
    hint="Текст підказки"
    max-width="24ch" // візуальна довжина поля у символах
    maxlength="100" // максимальна кількість символів у полі
    clearable
    type="text" // тип введеня: text, number, tel, email, url, search, password та інші
    inputmode="text" // тип клавіатури: text, numeric, decimal, tel, email, url, search, none
    autocapitalize="off" // форматування: off (усі малі), sentences (речення з великої), words (слова з великої), characters (усі великі)
    autocomplete="off" // автозаповнення off/on
    autocorrect="off" // автокорекція off/on
    spellcheck="false" // перевірка правопису false/true
    >
    <template #prepend-inner>
        <v-icon id="AppendMenu" class="cursor-pointer">mdi-alpha-b-box</v-icon>
    </template>
</v-text-field>

<!-- однорівневе меню -->
<v-menu activator="#AppendMenu" location="end">
  <v-list class="text-uppercase s-list cursor-pointer" max-height="384" width="140">
    <v-list-item>
      <template #prepend>
        <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
      </template>
      Тайтл 1
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
      </template>
      Тайтл 2
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon size="32"> mdi-numeric-3-box-outline </v-icon>
      </template>
      Тайтл 3
    </v-list-item>
    <v-list-item>
      <template #prepend>
        <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-4-box-outline </v-icon>
      </template>
      Тайтл 4
    </v-list-item>
  </v-list>
</v-menu>