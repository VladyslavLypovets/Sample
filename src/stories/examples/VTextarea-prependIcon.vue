<v-textarea
    label="Лейбл"
    hint="Текст підказки"
    max-width="40ch"
    rows="7"
    maxlength="1000"
    class="center-affix"
    counter
    type="text" 
    inputmode="text"
    autocapitalize="off"
    autocomplete="off"
    autocorrect="off"
    spellcheck="false"
>
    <template #prepend-inner>
        <v-icon id="show-menu" class="cursor-pointer">mdi-alpha-b-box</v-icon>
    </template>
</v-textarea>

<!-- однорівневе меню -->
<v-menu activator="#show-menu" location="end">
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