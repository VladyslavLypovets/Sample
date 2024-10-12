<script setup>
import { ref, watch, computed, useTemplateRef } from 'vue'
import { useDisplay } from 'vuetify'
import SForm from './SForm.vue'
import SBtn from './SBtn.vue'
import SBottomMenu from './SBottomMenu.vue'
import { format } from 'date-fns'
import { uk, ru } from 'date-fns/locale'

const model = defineModel()
const props = defineProps({
  quickDates: {
    type: Array,
    default: () => [],
    validator(value) {
      return value.every((v) =>
        [
          'day-before-yesterday',
          'yesterday',
          'today',
          'tomorrow',
          'day-after-tomorrow',
          'day-after-after-tomorrow',
          'in-week',
          'in-two-weeks',
          'in-three-weeks',
          'in-month',
          'in-two-months',
          'in-year',

          //
          'today-and-tomorrow',
          'yesterday-and-today',
          'yesterday-to-tomorrow',
          'next-two-days',
          'next-week',
          'next-two-weeks',
          'next-thirty-days',
          'last-two-days',
          'last-week',
          'last-two-weeks',
          'last-month',
          'last-two-months',
          'last-three-months',
          'last-six-months',
          'last-year',

          //
          'previous-two-days',
          'previous-week',
          'previous-two-weeks',
          'previous-month',
          'previous-two-months',
          'previous-three-months',
          'previous-six-months',
          'previous-year'
        ].includes(v)
      )
    }
  },
  multiple: [Number, Boolean, String]
})

const { mobile } = useDisplay()

const datePicker = useTemplateRef('datePicker')

const selectDialog = ref(false)
const date = ref()

function updateModelValue() {
  model.value = date.value
}

const getDateWithOffset = (offset) => {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  return date
}

const standartQuickMenu = [
  { title: 'Позавчора', id: 'day-before-yesterday', handler: () => getDateWithOffset(-2) },
  { title: 'Вчора', id: 'yesterday', handler: () => getDateWithOffset(-1) },
  { title: 'Сьогодні', id: 'today', handler: () => new Date() },
  { title: 'Завтра', id: 'tomorrow', handler: () => getDateWithOffset(1) },
  { title: 'Післязавтра', id: 'day-after-tomorrow', handler: () => getDateWithOffset(2) },
  { title: 'Через пару днів', id: 'day-after-after-tomorrow', handler: () => getDateWithOffset(3) },
  { title: 'Через неділю', id: 'in-week', handler: () => getDateWithOffset(7) },
  { title: 'Через 2 неділі', id: 'in-two-weeks', handler: () => getDateWithOffset(14) },
  { title: 'Через 3 неділі', id: 'in-three-weeks', handler: () => getDateWithOffset(21) },
  { title: 'Через місяць', id: 'in-month', handler: () => getDateWithOffset(4 * 7) },
  { title: 'Через пару місяців', id: 'in-two-months', handler: () => getDateWithOffset(2 * 4 * 7) },
  {
    title: 'В наступному році',
    id: 'in-year',
    handler: () => {
      const now = new Date()
      const date = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate())
      if (date.getDate() !== now.getDate()) {
        date.setMonth(date.getMonth() - 1)
        date.setDate(new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate())
      }
      return date
    }
  }
]

function setDate(selectedDate) {
  date.value = selectedDate
}

const isQuickBtn = computed(() => {
  return props.quickDates.length
})

function quickMenuItems() {
  if (isQuickBtn.value) {
    return standartQuickMenu.filter((v) => props.quickDates.includes(v.id))
  }
}

const headerDate = computed(() => {
  if (props.multiple == 'range' && date.value?.length >= 2) {
    let startDate = date.value[0]
    let endDate = date.value[date.value.length - 1]

    return format(startDate, 'd.LL.yyyy', { locale: uk }) + ' – ' + format(endDate, 'd.LL.yyyy', { locale: uk })
  }
  if (date.value instanceof Date || date.value?.length == 1) {
    return format(date.value, 'd MMMM yyyy, EEEEEE', { locale: uk })
  }

  if (date.value?.length) {
    return `${date.value?.length} ДН.`
  }
  
  return 'ОБЕРІТЬ ДАТУ'
})
const tooltip = computed(() => {
  if (props.multiple == 'range' && date.value?.length >= 2) {
    let startDate = date.value[0]
    let endDate = date.value[date.value.length - 1]

    return format(startDate, 'd MMMM yyyy', { locale: ru }) + ' – ' + format(endDate, 'd MMMM yyyy', { locale: ru })
  }

  if (date.value instanceof Date || date.value?.length == 1) {
    return format(date.value, 'dd.MM.yyyy, LLLL', { locale: ru })
  }
  return ''
})

watch(model, (newVal, oldValue) => {
  if (newVal == null) {
    date.value = null
  }
})
</script>

<template>
  <s-form
    v-model="selectDialog"
    variant="date"
    :width="!mobile ? 320 : 'w-100'"
    card-text-class="ma-0 pa-0"
    min-height="464px"
    height="fit-content"
    title-off
    @submit="updateModelValue()"
  >
    <div class="s-date-picker h-100 d-flex align-end">
      <v-date-picker
        ref="datePicker"
        v-model="date"
        color="primary"
        width="100%"
        height="'revert-layer'"
        title=""
        rounded="0"
        :show-adjacent-months="false"
        :multiple="multiple"
      >
        <template #header>
          <div class="d-flex justify-space-between align-center px-3 h-100 text-uppercase">
            <v-tooltip location="top" :disabled="!date || props.multiple == true">
              <template #activator="{ props }">
                <div v-bind="props" class="text-h6">
                  {{ headerDate }}
                </div>
              </template>
              <span class="text-uppercase">{{ tooltip }}</span></v-tooltip
            >
            <template v-if="mobile">
              <s-bottom-menu>
                <template #activator="{ props }">
                  <s-btn v-if="isQuickBtn" v-bind="props" icon="mdi-calendar-star" color="fff" />
                </template>
                <v-list-item
                  class="text-uppercase"
                  v-for="quick in quickMenuItems()"
                  :key="quick.id"
                  @click="() => setDate(quick.handler())"
                  >{{ quick.title }}
                </v-list-item>
              </s-bottom-menu>
            </template>
            <template v-else>
              <v-menu location="end">
                <template #activator="{ props }">
                  <s-btn v-if="isQuickBtn" v-bind="props" icon="mdi-calendar-star" color="fff" />
                </template>
                <v-list class="s-list text-uppercase">
                  <v-list-item
                    v-for="quick in quickMenuItems()"
                    :key="quick.id"
                    @click="() => setDate(quick.handler())"
                    >{{ quick.title }}
                  </v-list-item>
                </v-list>
              </v-menu>
            </template>
          </div>
        </template>
      </v-date-picker>
    </div>
  </s-form>
  <slot name="activator" :props="{ onClick: () => (selectDialog = true) }" />
</template>

<style lang="scss">
.s-date-picker {
  button {
    border-radius: 0 !important;
  }
  .v-picker-title {
    display: none;
  }
  .v-picker__header {
    height: 60px;
  }
  .v-date-picker-years {
    height: 'revert-layer' !important;
    scrollbar-width: thin;
  }
  .v-date-picker-years__content .v-btn,
  .v-date-picker-months__content .v-btn {
    border-radius: 0;
    width: auto;
  }
}
</style>
