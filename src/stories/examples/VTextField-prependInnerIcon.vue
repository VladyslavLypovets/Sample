<v-text-field
    label="Передня іконка"
    hint="Текст підказки"
    max-width="24ch"
    maxlength="100"
    clearable
    type="text"
    inputmode="text"
    autocapitalize="off"
    autocomplete="off"
    autocorrect="off"
    spellcheck="false"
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