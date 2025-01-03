<script setup>
import { ref, watch, computed, useTemplateRef } from 'vue'
import { useDisplay } from 'vuetify'
import SForm from './SForm.vue'
import { VBtn } from 'vuetify/lib/components/index.mjs'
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
  multiple: [Number, Boolean, String],
  allowedDates: [Array],
  min: [String],
  max: [String]
})

const { mobile } = useDisplay()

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

const getDaysInMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
}

const standardQuickMenu = [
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

const standardMultipleQuickMenu = [
  { title: 'Вчора', id: 'yesterday', handler: () => getDateWithOffset(-1) },
  { title: 'Сьогодні', id: 'today', handler: () => new Date() },
  { title: 'Завтра', id: 'tomorrow', handler: () => getDateWithOffset(1) },
  {
    title: 'Суміжні дні',
    submenu: [
      {
        title: 'Сьогодні та завтра',
        id: 'today-and-tomorrow',
        handler: () => [new Date(), getDateWithOffset(1)]
      },
      {
        title: 'Вчора та сьогодні',
        id: 'yesterday-and-today',
        handler: () => [getDateWithOffset(-1), new Date()]
      },
      {
        title: 'Вчора, сьогодні та завтра',
        id: 'yesterday-to-tomorrow',
        handler: () => [getDateWithOffset(-1), new Date(), getDateWithOffset(1)]
      }
    ]
  },
  {
    title: 'Наступні дні',
    submenu: [
      {
        title: 'Наступні 2 дні',
        id: 'next-two-days',
        handler: () => [getDateWithOffset(1), getDateWithOffset(2)]
      },
      {
        title: 'Наступні 7 днів',
        id: 'next-week',
        handler: () => [getDateWithOffset(1), getDateWithOffset(7)]
      },
      {
        title: 'Наступні 14 днів',
        id: 'next-two-weeks',
        handler: () => [getDateWithOffset(1), getDateWithOffset(14)]
      },
      {
        title: 'Наступні 30 днів',
        id: 'next-thirty-days',
        handler: () => [getDateWithOffset(1), getDateWithOffset(30)]
      }
    ]
  },
  {
    title: 'Останні дні',
    submenu: [
      {
        title: 'Останні 2 дні',
        id: 'last-two-days',
        handler: () => [getDateWithOffset(-1), new Date()]
      },
      {
        title: 'Останні 7 днів',
        id: 'last-week',
        handler: () => [getDateWithOffset(-6), new Date()]
      },
      {
        title: 'Останні 14 днів',
        id: 'last-two-weeks',
        handler: () => [getDateWithOffset(-13), new Date()]
      },
      {
        title: 'Останній місяць',
        id: 'last-month',
        handler: () => [getDateWithOffset(-29), new Date()]
      },
      {
        title: 'Останні 2 місяці',
        id: 'last-two-months',
        handler: () => [getDateWithOffset(-59), new Date()]
      },
      {
        title: 'Останні 3 місяці',
        id: 'last-three-months',
        handler: () => [getDateWithOffset(-89), new Date()]
      },
      {
        title: 'Останні півроку',
        id: 'last-six-months',
        handler: () => [getDateWithOffset(-179), new Date()]
      },
      {
        title: 'Останній рік',
        id: 'last-year',
        handler: () => [getDateWithOffset(-364), new Date()]
      }
    ]
  },
  {
    title: 'Попередні дні',
    submenu: [
      {
        title: 'Попередні 2 дні',
        id: 'previous-two-days',
        handler: () => [getDateWithOffset(-2), getDateWithOffset(-1)]
      },
      {
        title: 'Попередній тиждень',
        id: 'previous-week',
        handler: () => {
          const k = new Date().getDay() || 7
          return [getDateWithOffset(-k - 6), getDateWithOffset(-k)]
        }
      },
      {
        title: 'Попередні 2 тижні',
        id: 'previous-two-weeks',
        handler: () => {
          const k = new Date().getDay() || 7
          return [getDateWithOffset(-k - 13), getDateWithOffset(-k)]
        }
      },
      {
        title: 'Попередній місяць',
        id: 'previous-month',
        handler: () => {
          const start = new Date(new Date().setMonth(new Date().getMonth() - 1))
          start.setDate(1)
          const end = new Date(start)
          end.setDate(getDaysInMonth(end))
          return [start, end]
        }
      },
      {
        title: 'Попередні 2 місяці',
        id: 'previous-two-months',
        handler: () => {
          const start = new Date(new Date().setMonth(new Date().getMonth() - 2))
          start.setDate(1)
          const end = new Date(new Date().setMonth(new Date().getMonth() - 1))
          end.setDate(getDaysInMonth(end))
          return [start, end]
        }
      },
      {
        title: 'Попередні 3 місяці',
        id: 'previous-three-months',
        handler: () => {
          const start = new Date(new Date().setMonth(new Date().getMonth() - 3))
          start.setDate(1)
          const end = new Date(new Date().setMonth(new Date().getMonth() - 1))
          end.setDate(getDaysInMonth(end))
          return [start, end]
        }
      },
      {
        title: 'Попередні півроку',
        id: 'previous-six-months',
        handler: () => {
          const start = new Date(new Date().setMonth(new Date().getMonth() - 6))
          start.setDate(1)
          const end = new Date(new Date().setMonth(new Date().getMonth() - 1))
          end.setDate(getDaysInMonth(end))
          return [start, end]
        }
      },
      {
        title: 'Попередній рік',
        id: 'previous-year',
        handler: () => {
          const lastYear = new Date().getFullYear() - 1
          return [new Date(`${lastYear}-01-01`), new Date(`${lastYear}-12-31`)]
        }
      }
    ]
  }
]

function setDate(selectedDate) {
  if (selectedDate?.length == 2) {
    let range = getDateRange(selectedDate[0], selectedDate[1])
    date.value = range
    return
  }
  
  date.value = selectedDate
}

const isQuickBtn = computed(() => {
  return props.quickDates.length
})

function quickMenuItems() {
  if (isQuickBtn.value) {
    return standardQuickMenu.filter((v) => props.quickDates.includes(v.id))
  }
}

function quickMultipleMenuItems() {
  if (isQuickBtn.value) {
    return standardMultipleQuickMenu.filter((v) => {
      if (v?.submenu) {
        return v.submenu.filter((vv) => props.quickDates.includes(vv.id))
      }
      return props.quickDates.includes(v.id)
    })
  }
}

const headerDate = computed(() => {
  if (props.multiple == 'range' && date.value?.length >= 2) {
    let startDate = date.value[0]
    let endDate = date.value[date.value.length - 1]

    return (
      format(startDate, 'd.LL.yyyy', { locale: uk }) +
      ' – ' +
      format(endDate, 'd.LL.yyyy', { locale: uk })
    )
  }
  if (date.value instanceof Date || date.value?.length == 1) {
    return format(date.value, 'd MMMM yyyy, EEEEEE', { locale: uk }).toUpperCase();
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

    return (
      format(startDate, 'd MMMM yyyy', { locale: ru }) +
      ' – ' +
      format(endDate, 'd MMMM yyyy', { locale: ru })
    )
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

function getDateRange(startDate, endDate) {
  const dateArray = []
  let currentDate = new Date(startDate)

  // Приводимо кінцеву дату до початку наступного дня
  const end = new Date(endDate)
  end.setHours(23, 59, 59, 999) // Кінець дня

  while (currentDate <= end) {
    dateArray.push(new Date(currentDate))
    currentDate.setDate(currentDate.getDate() + 1) // Зсуваємо на один день вперед
    currentDate.setHours(0, 0, 0, 0) // Скидаємо час до початку наступного дня
  }

  return dateArray
}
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
        v-model="date"
        color="primary"
        width="100%"
        height="'revert-layer'"
        title=""
        rounded="0"
        :show-adjacent-months="false"
        :multiple="multiple"
        :allowedDates="allowedDates"
        :min="min"
        :max="max"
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
                <template v-if="multiple">
                  <template v-for="quick in quickMultipleMenuItems()">
                    <v-list-item
                      class="text-uppercase"
                      v-if="!quick?.submenu"
                      :key="quick.id"
                      @click="() => setDate(quick.handler())"
                      >{{ quick.title }}</v-list-item
                    >
                    <v-list-item v-else :title="quick.title.toUpperCase()" append-icon="mdi-chevron-right">
                      <s-bottom-menu activator="parent" submenu>
                        <v-list-item
                          v-for="item in quick.submenu"
                          :key="item.id"
                          @click="() => setDate(item.handler())"
                          >{{ item.title.toUpperCase() }}</v-list-item
                        >
                      </s-bottom-menu>
                    </v-list-item>
                  </template>
                </template>
                <template v-else>
                  <v-list-item
                    class="text-uppercase"
                    v-for="quick in quickMenuItems()"
                    :key="quick.id"
                    @click="() => setDate(quick.handler())"
                    >{{ quick.title }}
                  </v-list-item>
                </template>
              </s-bottom-menu>
            </template>
            <template v-else>
              <v-menu location="end">
                <template #activator="{ props }">
                  <s-btn v-if="isQuickBtn" v-bind="props" icon="mdi-calendar-star" color="fff" />
                </template>
                <v-list class="s-list cursor-pointer text-uppercase">
                  <template v-if="multiple">
                    <template v-for="quick in quickMultipleMenuItems()">
                      <v-list-item
                        v-if="!quick?.submenu"
                        :key="quick.id"
                        @click="() => setDate(quick.handler())"
                        >{{ quick.title.toUpperCase() }}</v-list-item
                      >
                      <v-list-item v-else :title="quick.title.toUpperCase()" append-icon="mdi-chevron-right">
                        <v-menu activator="parent" width="232" open-on-click submenu>
                          <v-list class="s-list cursor-pointer text-uppercase">
                            <v-list-item
                              v-for="item in quick.submenu"
                              :key="item.id"
                              @click="() => setDate(item.handler())"
                              >{{ item.title }}</v-list-item
                            >
                          </v-list>
                        </v-menu>
                      </v-list-item>
                    </template>
                  </template>
                  <template v-else>
                    <v-list-item
                      v-for="quick in quickMenuItems()"
                      :key="quick.id"
                      @click="() => setDate(quick.handler())"
                      >{{ quick.title }}
                    </v-list-item>
                  </template>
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