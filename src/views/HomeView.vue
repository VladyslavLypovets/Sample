<script setup>
import { inject, onMounted, ref, watch } from 'vue'
import { useTitle } from '@vueuse/core'
import SCombobox from '@/components/SCombobox.vue'
import PhoneContextMenu from '@/components/PhoneContextMenu.vue'
import SPhoneField from '@/components/SPhoneField.vue'
import SPhoneToolbox from '@/components/SPhoneToolbox.vue'
import UaCompanyNameField from '@/components/UaCompanyNameField.vue'
import SGeolocationField from '@/components/SGeolocationField.vue'
import SSiteField from '@/components/SSiteField.vue'
import SNumberInput from '@/components/SNumberInput.vue'
import VTextareaLabelIconsExample from '@/stories/examples/VTextarea-labelIconsExample.vue'
import Weather from '@/components/Weather.vue'


useTitle('Демо сторінка')

const selected = ref()
const search = ref()
const pwd = ref()
const email = ref()
const combo = ref()
const items = ref([
  {
    id: 0,
    title: 'Тест 0',
    selected: false
  },
  {
    id: 1,
    title: 'Тест 1',
    selected: false
  },
  {
    id: 2,
    title: 'Тест 2',
    selected: true
  },
  {
    id: 3,
    title: 'Тест 3',
    selected: false
  },
  {
    id: 'abc',
    title: 'Тестовий чіп з довгим дуже описом 4',
    selected: true
  }
])

const itemsMenu = ref(['овочі', 'фрукти', 'солодощі'])

const itemsFruits = ref([
  {
    title: 'Морква лдлдладфвлыа дфывладлфыдвл выдалдвла',
    tags: ['овочі', 'помаранчевий'],
    selected: false,
    id: 1
  },

  { title: 'Картопля', tags: ['овочі', 'коричневий'], selected: true, id: 2 },

  { title: 'Огірок', tags: ['овочі', 'зелений'], selected: false, id: 4 },

  { title: 'Помідор', tags: ['овочі', 'червоний'], selected: false, id: 5 },

  { title: 'Кабачок', tags: ['овочі', 'зелений'], selected: false, id: 6 },

  { title: 'Цибуля', tags: ['овочі', 'білий'], selected: false, id: 7 },

  { title: 'Перець', tags: ['овочі', 'червоний'], selected: false, id: 8 },

  { title: 'Баклажан', tags: ['овочі', 'фіолетовий'], selected: false, id: 9 },

  { title: 'Буряк', tags: ['овочі', 'червоний'], selected: false, id: 10 },

  { title: 'Капуста', tags: ['овочі', 'зелений'], selected: false, id: 11 },

  { title: 'Яблуко', tags: ['фрукти', 'червоний'], selected: false, id: 12 },

  { title: 'Банан', tags: ['фрукти', 'жовтий'], selected: false, id: 13 },

  { title: 'Апельсин', tags: ['фрукти', 'оранжевий'], selected: false, id: 14 },

  { title: 'Груша', tags: ['фрукти', 'зелений'], selected: false, id: 15 },

  { title: 'Виноград', tags: ['фрукти', 'фіолетовий'], selected: false, id: 16 },

  { title: 'Лимон', tags: ['фрукти', 'жовтий'], selected: true, id: 17 },

  { title: 'Ківі', tags: ['фрукти', 'коричневий'], selected: false, id: 18 },

  { title: 'Ананас', tags: ['фрукти', 'жовтий'], selected: false, id: 19 },

  { title: 'Полуниця', tags: ['фрукти', 'червоний'], selected: false, id: 20 },

  { title: 'Манго', tags: ['фрукти', 'зелений'], selected: false, id: 21 },

  { title: 'Шоколад', tags: ['солодощі', 'коричневий'], selected: false, id: 22 },

  { title: 'Зефір', tags: ['солодощі', 'білий'], selected: false, id: 23 },

  { title: 'Торт', tags: ['солодощі', 'білий'], selected: true, id: 24 },

  { title: 'Льодяник', tags: ['солодощі', 'червоний'], selected: false, id: 25 },

  { title: 'Печиво', tags: ['солодощі', 'золотистий'], selected: false, id: 26 },

  { title: 'Маршмеллоу', tags: ['солодощі', 'рожевий'], selected: true, id: 27 },

  { title: 'Вафлі', tags: ['солодощі', 'бежевий'], selected: false, id: 28 },

  { title: 'Карамель', tags: ['солодощі', 'бурштиновий'], selected: false, id: 29 },

  { title: 'Пастила', tags: ['солодощі', 'білий'], selected: false, id: 30 },

  { title: 'Пряник', tags: ['солодощі', 'коричневий'], selected: false, id: 31 }
])

const phone = ref('+380507370065')
const geo = ref()

const site = ref()
</script>

<template>
  <v-container class="d-flex" fluid>
    <Weather />
    <!-- <s-geolocation-field v-model="geo" /> -->
    <!-- <s-site-field v-model="site" /> -->
    <s-number-input
      label="Числове поле"
      suffix="грн"
      width="40ch"
      rounding-method="nearest"
      :rounding-value="0.10"
    ></s-number-input>

    <!-- <f-btn prepend-icon="mdi-elephant">Filled Кнопка</f-btn>
    <f-btn prepend-icon="mdi-elephant" color="success">Filled Кнопка</f-btn>
    <f-btn prepend-icon="mdi-elephant" color="warning">Filled Кнопка</f-btn>
    <f-btn prepend-icon="mdi-elephant" color="error">Filled Кнопка</f-btn>
    <s-btn prepend-icon="mdi-elephant" filled>Filled Кнопка</s-btn>
    <s-btn prepend-icon="mdi-elephant" color="success" filled>Filled Кнопка</s-btn> -->

    <!-- <TestField></TestField>
    <VTextareaLabelIconsExample></VTextareaLabelIconsExample> -->

    <!-- <f-btn prepend-icon="mdi-elephant" color="success">Filled Кнопка</f-btn>
    <s-btn prepend-icon="mdi-elephant" color="success" filled>Filled Кнопка</s-btn> -->

    <!-- <ua-company-name-field></ua-company-name-field> -->
    <!-- <s-phone-field class="ma-2" :clipboard="true"></s-phone-field>
    <s-phone-toolbox class="ma-2"></s-phone-toolbox> -->
    <!-- <phone-context-menu :phone="phone">
      <template #activator="{ props }">
        <v-btn v-bind="props">ТЕСТ</v-btn>
      </template>
    </phone-context-menu> -->

    <!-- <v-combobox max-width="30ch" :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming', 'California1', 'Colorado1', 'Florida1', 'Georgia1', 'Texas1', 'Wyoming1']" chips multiple></v-combobox> -->
    <!-- <s-combobox
      v-model="selected"
      label="Тест"
      prepend-icon="mdi-elephant"
      :items="itemsFruits"
      :filters-menu="itemsMenu"
      :rows="3"
      max-width="40ch"
    ></s-combobox> -->
    <!-- <s-chips v-model="vchips"></s-chips> -->
    <!-- <s-chips v-model="vchips" closable></s-chips> -->
    <!-- <s-chips v-model="vchips" size="x-small" closable></s-chips> -->

    <!-- <v-icon>mdi-cog</v-icon>
    <v-icon color="warning">mdi-cog</v-icon>
    <v-text-field prepend-icon="mdi-cog"></v-text-field> -->

    <!-- <v-combobox
      label="Combobox"
      v-model="combo"
      :items="vchips"
      item-title="title"
      chips
      return-object
      multiple
      @click.prevent=""
    >
      <template #chip="{ item, index, props }">
        <v-chip
          :class="{
            'text-warning': item.raw.selected
          }"
          :value="true"
          :filter="true"
          label
          @click.stop="updateSelected(index)"
        >
          <template #prepend>
            <v-icon v-if="item.raw.selected" class="mr-1" size="16" density="comfortable">mdi-alert-outline</v-icon>
          </template>
          {{ item.title }}</v-chip
        >
      </template>
    </v-combobox> -->

    <!-- <v-text-field>
      <s-chips v-model="vchips"></s-chips>
      
    </v-text-field> -->

    <!-- <s-search-field v-model="search" /> -->
    <!-- <s-password-field v-model="pwd" max-width="20ch" /> -->
    <!-- <s-email-field v-model="email" max-width="24ch" /> -->

    <!-- <v-select menu-icon="" :menu="true" class="ma-2 two-rows" item-color="success" label="Селект" :items="items" max-width="30ch" chips closable-chips multiple></v-select>

    <v-number-input label="Тест" variant="underlined" max-width="32ch" hide-spin-buttons active></v-number-input>
    <v-number-input type="number" label="Тест" variant="underlined" max-width="32ch" suffix="грн" inset :hide-spin-buttons="true" active></v-number-input> -->

    <!-- <v-select class="ma-2" label="Лише читання" :items="items" max-width="25ch" readonly></v-select>
    <v-select class="ma-2" label="Неактивне" :items="items" max-width="25ch" disabled></v-select>
    <v-select class="ma-2" label="Підказка" :items="items" max-width="25ch" hint="Оберіть місто"></v-select>
    <v-select class="ma-2" label="Постійна підказка" :items="items" max-width="25ch" hint="Оберіть місто" persistent-hint></v-select>
    <v-select class="ma-2" label="Іконка зовні" :items="items" max-width="25ch" prepend-icon="mdi-text-box-plus"></v-select>
    <v-select class="ma-2" label="Іконка всередині" :items="items" max-width="25ch" prepend-inner-icon="mdi-text-box-plus"></v-select>
    <v-select class="ma-2" label="Іконка всередині" :items="items" max-width="25ch" append-inner-icon="mdi-text-box-plus"></v-select>
    <v-select class="ma-2" label="Іконка зовні" :items="items" max-width="25ch" append-icon="mdi-text-box-plus"></v-select> -->

    <!-- <v-textarea class="ma-2" label="Без іконок" width="32ch"></v-textarea>
    <v-textarea class="ma-2" label="Лічильник" width="32ch" counter></v-textarea>
    <v-textarea class="ma-2" label="Лише читання" width="32ch" readonly></v-textarea>
    <v-textarea class="ma-2" label="Неактивне" width="32ch" disabled></v-textarea>
    <v-textarea class="ma-2" label="Підказка" width="32ch" hint="Текст підказки"></v-textarea>
    <v-textarea
      class="ma-2"
      label="Постійна підказка"
      width="32ch"
      hint="Текст підказки"
      persistent-hint
    ></v-textarea>
    <v-hover>
      <template v-slot:default="{ isHovering, props }">
        <v-textarea v-bind="props" class="ma-2" width="32ch">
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
    </v-textarea> -->

    <!-- <v-card class="ma-2" title="ІКОНКИ" width="320">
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
    </v-card> -->

    <!-- <s-form title="Тест" variant="save">
      <template #activator="{ props }">
        <s-btn v-bind="props">Форма</s-btn>
      </template>
      <v-text-field label="Тест"></v-text-field>
    </s-form> -->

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

<style lang="scss">
.v-select {
  .v-field__input {
    row-gap: 0px;
  }
}

.two-rows {
  .v-field__input {
    row-gap: 0px !important;
    max-height: 90px;
    overflow-y: auto;
    scrollbar-width: thin;
  }
}

.three-rows {
  .v-field__input {
    row-gap: 0px !important;
    max-height: 124px;
    overflow-y: auto;
    scrollbar-width: thin;
  }
}

.four-rows {
  .v-field__input {
    row-gap: 0px !important;
    max-height: 160px;
    overflow-y: auto;
    scrollbar-width: thin;
  }
}

.five-rows {
  .v-field__input {
    row-gap: 0px !important;
    max-height: 194px;
    overflow-y: auto;
    scrollbar-width: thin;
  }
}
</style>
