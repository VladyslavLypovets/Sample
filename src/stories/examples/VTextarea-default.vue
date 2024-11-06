<template>
  <div class="d-flex flex-wrap">
    <v-textarea class="ma-2" v-model="args.modelValue" label="Без іконок" width="32ch"></v-textarea>
    <v-textarea
      class="ma-2"
      v-model="args.modelValue"
      label="Лічильник"
      width="32ch"
      counter
    ></v-textarea>
    <v-textarea
      class="ma-2"
      v-model="args.modelValue"
      label="Лише читання"
      width="32ch"
      readonly
    ></v-textarea>
    <v-textarea
      class="ma-2"
      v-model="args.modelValue"
      label="Неактивне"
      width="32ch"
      disabled
    ></v-textarea>
    <v-textarea
      class="ma-2"
      v-model="args.modelValue"
      label="Підказка"
      width="32ch"
      hint="Текст підказки"
    ></v-textarea>
  </div>
  <div class="d-flex flex-wrap">
    <v-textarea
      class="ma-2"
      v-model="args.modelValue"
      label="Постійна підказка"
      width="32ch"
      hint="Текст підказки"
      persistent-hint
    ></v-textarea>
    <v-hover>
      <template v-slot:default="{ isHovering, props }">
        <v-textarea v-model="args.modelValue" v-bind="props" class="ma-2" width="32ch">
          <template #label>
            ІКОНКИ У LABEL
            <template v-if="isHovering">
              <v-icon size="16">mdi-content-copy</v-icon>
              <v-icon color="warning" size="16">mdi-hand-back-left</v-icon>
            </template>
            <v-icon size="16">mdi-cog</v-icon>
          </template>
        </v-textarea>
      </template>
    </v-hover>
    <v-textarea
      class="ma-2"
      label="Помилка"
      width="32ch"
      error-messages="текст помилки"
    ></v-textarea>
    <v-textarea class="ma-2" label="Помилка" width="32ch" messages="Текст помилки">
      <template #message="{ message }">
        <span class="text-error">{{ message }}</span>
      </template>
    </v-textarea>
    <v-textarea class="ma-2" label="Помилка" width="32ch" messages="Текст попередження">
      <template #message="{ message }">
        <span class="text-warning">{{ message }}</span>
      </template>
    </v-textarea>
  </div>
</template>
