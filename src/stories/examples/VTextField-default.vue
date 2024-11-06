<template>
  <div class="d-flex flex-wrap">
    <v-card class="ma-2" title="ІКОНКИ" width="320">
      <v-card-text>
        <v-text-field label="Без іконок"></v-text-field>
        <v-text-field label="Зовнішня іконка" prepend-icon="mdi-alpha-a-box"></v-text-field>
        <v-text-field label="Внутрішня іконка" prepend-inner-icon="mdi-alpha-b-box"></v-text-field>
        <v-text-field label="Внутрішня іконка" append-inner-icon="mdi-alpha-c-box"></v-text-field>
        <v-text-field label="Внутрішня іконка" append-icon="mdi-alpha-d-box"></v-text-field>
        <v-hover>
          <template v-slot:default="{ isHovering, props }">
            <v-text-field v-bind="props">
              <template #label>
                ІКОНКИ У LABEL
                <template v-if="isHovering">
                  <v-icon size="16">mdi-content-copy</v-icon>
                  <v-icon color="warning" size="16">mdi-hand-back-left</v-icon>
                </template>
                <v-icon size="16">mdi-cog</v-icon>
              </template>
            </v-text-field>
          </template>
        </v-hover>
      </v-card-text>
    </v-card>

    <v-card class="ma-2" title="СТАН" width="320">
      <v-card-text>
        <v-text-field
          label="Очищуване"
          prepend-inner-icon="mdi-alpha-b-box"
          clearable
        ></v-text-field>
        <v-text-field
          label="Лише читання"
          prepend-inner-icon="mdi-alpha-b-box"
          readonly
        ></v-text-field>
        <v-text-field
          label="Неактивне"
          prepend-inner-icon="mdi-alpha-b-box"
          disabled
        ></v-text-field>
      </v-card-text>
    </v-card>

    <v-card class="ma-2" title="ПРИМІТКИ" width="320">
      <v-card-text>
        <v-text-field label="Підкажчик" placeholder="Плейсхолдер"></v-text-field>
        <v-text-field label="Префікс" prefix="логін"></v-text-field>
        <v-text-field label="Суфікс" suffix="@ukr.net"></v-text-field>
        <v-text-field label="Підказка" hint="Оберіть місто"></v-text-field>
        <v-text-field label="Постійна підказка" hint="Оберіть місто" persistent-hint></v-text-field>
      </v-card-text>
    </v-card>
  </div>
</template>
