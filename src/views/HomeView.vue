<script setup>
import { inject, ref } from 'vue'
import SBtn from '@/components/SBtn.vue'
import SForm from '@/components/SForm.vue'

const toggle = ref(false)
const selected = ref()
</script>

<template>
  <v-container class="d-flex" fluid>

    <s-form title="Тест" variant="save">
      <template #activator="{ props }">
        <s-btn v-bind="props">Форма</s-btn>
      </template>
      <v-text-field label="Тест"></v-text-field>
    </s-form>

    <!-- <v-card width="480">
      <v-card-title class="pa-0 d-flex justify-space-between align-center">
        <v-text-field class="ml-3" label="ДАТА" max-width="140" density="comfortable" hide-details></v-text-field>
        <s-btn-group class="mr-0" wdivided>
          <v-divider vertical />
          <s-btn icon="mdi-cog" action />
          <s-btn icon="mdi-phone" action />
          <s-btn icon="mdi-account" action />
        </s-btn-group>
      </v-card-title>
      <v-card-text class="pa-3">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto quasi quod laborum totam vel nemo autem earum accusamus beatae fuga, assumenda rem molestiae odit minus mollitia doloremque adipisci, sunt eligendi.
        <v-text-field label="ТЕ" density="comfortable" error-messages="тестова помилка"></v-text-field>
        <v-text-field label="DЕ" error-messages="тестова помилка"></v-text-field>
        <v-text-field label="DЕ" density="compact" error-messages="тестова помилка"></v-text-field>
      </v-card-text>
    </v-card> -->

    <!-- <v-card class="mx-4" width="400">
      <v-card-title class="ma-0 pa-0">
        <v-list-item>
          <template #prepend>
            <v-icon>mdi-phone</v-icon>
          </template>
          <span class="text-uppercase">Телефонія</span>
          <template #append>
            <v-btn-icon icon="mdi-cog" flat @click.stop="toggle = !toggle" />
          </template>
        </v-list-item>
        <v-divider />
      </v-card-title>
      <template v-if="toggle">
        <v-card-text class="pt-4">
          <v-file-input label="File input"></v-file-input>
          <v-select label="Select"
            :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']"></v-select>
          <v-autocomplete color="primary" label="Autocomplete"
            :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']"></v-autocomplete>
          <v-combobox label="Combobox"
            :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']"></v-combobox>
          <v-text-field label="TextField" clearable></v-text-field>
          <v-textarea label="Textarea"></v-textarea>

          <SlonChip>😍Test</SlonChip>

          <v-chip closable>
            Chip
          </v-chip>
          <v-chip closable>
            Chip
          </v-chip>
          <v-chip closable>
            And
          </v-chip>
          <v-chip closable>
            Dale
          </v-chip>

          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            And
          </v-chip>
          <v-chip>
            Dale
          </v-chip>

          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            And
          </v-chip>
          <v-chip>
            Dale
          </v-chip>

          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            And
          </v-chip>
          <v-chip>
            Dale
          </v-chip>
        </v-card-text>
      </template>
    </v-card> -->
  </v-container>
</template>

<style lang="scss"></style>
