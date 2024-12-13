<!-- обгортка s-form (варіанти: default, submit, add, save, close, send, edit, confirm, warning) -->
<s-form title="Тайтл" cardTextClass="pa-2 ma-2" width="600" height="auto" variant="default">
  
  <!-- шаблон для активатора -->
  <template #activator="{ props }">
    <s-btn v-bind="props">Default</s-btn>
  </template>

  <!--контейнер вмісту форми -->
  <div>
    <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
    <v-text-field label="Поле" :rules="[(v) => !!v || 'Введіть значення',]"></v-text-field>
  </div>

</s-form>