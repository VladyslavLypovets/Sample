<script setup>
import { inject, ref } from 'vue'
import SBtn from '@/components/SBtn.vue'
import SBtnGroup from '@/components/SBtnGroup.vue'
import SForm from '@/components/SForm.vue'
import STimeField from '@/components/STimeField.vue'
import STimePicker from '@/components/STimePicker.vue'
import SDateField from '@/components/SDateField.vue'

let playAudio = inject('playAudio')
function start() {
  playAudio(
    'https://files.ceenaija.com/wp-content/uploads/music/2022/07/Bobby_McFerrin_-_Dont_Worry_Be_Happy_CeeNaija.com_.mp3'
  )
}

const form = ref(false)
const formVariant = ref('default')

let confirmDialog = inject('confirmDialog')
async function testConfirmDialog() {
  let res = await confirmDialog({ title: 'Тест', message: 'Тестове повідомлення сервіс' })

  console.log('Результат ', res)
}

async function testConfirmDialog2() {
  let res = await confirmDialog({})

  console.log('Результат ', res)
}

// s-time-picker
const time1 = ref()
const time2 = ref('01:23')

const date1 = ref()
const date2 = ref()
</script>

<template>
  <v-container class="d-flex flex-column" fluid>
    <!-- <v-time-picker v-model="time"></v-time-picker>

    <div>{{ time }}</div> -->

    <s-time-field class="ma-2" v-model="time1" />
    <s-time-field class="ma-2" v-model="time2" />

    <s-date-field class="ma-2" v-model="date1"></s-date-field>
    <s-date-field class="ma-2" v-model="date2"></s-date-field>

    <!-- <v-date-picker></v-date-picker> -->

    <!-- <v-btn class="ma-2" width="200" @click="start">СТАРТ</v-btn>
    <v-btn class="ma-2" width="200" @click="testConfirmDialog">confirmDialog</v-btn>
    <v-btn class="ma-2" width="200" @click="testConfirmDialog2">confirmDialog</v-btn>

    <v-select
      v-model="formVariant"
      label="Варіант форми"
      :items="['default', 'submit', 'add', 'save', 'close', 'send', 'edit', 'confirm', 'warning']"
    ></v-select>
    <SForm v-model="form" title="Тестова форма" :variant="formVariant">
      <template #activator="{ props }">
        <v-btn v-bind="props" width="200">Перевірка форми</v-btn>
      </template>
      <v-text-field
        label="Поле"
        variant="underlined"
        :rules="[
          (v) => !!v || 'Name is required',
          (v) => (v && v.length <= 10) || 'Name must be 10 characters or less'
        ]"
      ></v-text-field>
    </SForm> -->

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

    <!-- <s-btn-group class="ma-2" wdivided>
      <s-btn>Тест1</s-btn>
      <s-btn>Тест2</s-btn>
      <s-btn>Тест3</s-btn>
    </s-btn-group>

    <s-btn-group class="ma-2" wadivided>
      <s-btn>Тест1</s-btn>
      <s-btn>Тест2</s-btn>
      <s-btn>Тест3</s-btn>
    </s-btn-group>

    <s-btn-group class="ma-2" border wdivided>
      <s-btn>Тест1</s-btn>
      <s-btn>Тест2</s-btn>
      <s-btn>Тест3</s-btn>
    </s-btn-group>

    <div class="d-flex">
      <s-btn-group class="ma-2" vertical vdivided>
        <s-btn icon="mdi-elephant" />
        <s-btn icon="mdi-elephant" />
        <s-btn icon="mdi-elephant" />
      </s-btn-group>

      <s-btn-group class="ma-2" vertical vadivided>
        <s-btn icon="mdi-elephant" />
        <s-btn icon="mdi-elephant" />
        <s-btn icon="mdi-elephant" />
      </s-btn-group>

      <s-btn-group class="ma-2" vertical border vdivided>
        <s-btn icon="mdi-elephant" />
        <s-btn icon="mdi-elephant" />
        <s-btn icon="mdi-elephant" />
      </s-btn-group>
    </div>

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
