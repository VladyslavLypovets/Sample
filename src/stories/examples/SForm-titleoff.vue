<!-- обгортка s-form (пропс titleOff прибирає заголовок у формі) -->
<s-form cardTextClass="pa-2 ma-2" width="600" height="auto" variant="submit" titleOff>
  
  <!-- шаблон для активатора -->
  <template #activator="{ props }">
    <s-btn v-bind="props" prepend-icon="mdi-head-minus-outline" width="160">TitleOff</s-btn>
  </template>

  <!--контейнер вмісту форми -->
  <div>
    <v-text-field label="Поле"></v-text-field>
    <v-text-field label="Поле"></v-text-field>
</div>

</s-form>