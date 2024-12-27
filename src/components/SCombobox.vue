<script setup>
import { ref, watch, useTemplateRef, onMounted, inject } from 'vue'
import { useDisplay } from 'vuetify'
import SChips from './SChips.vue'


const notify = inject('notify')

const model = defineModel()
const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  optionField: {
    type: String,
    default: 'title'
  },
  selectedField: {
    type: String,
    default: 'title',
  },
  closable: {
    type: Boolean,
    default: true
  },
  prependIcon: {
    type: String
  },
  filtersMenu: {
    type: Array
  },
  rows: {
    type: [Number, String],
    validator: v => !isNaN(parseFloat(v))
  },
  keywords: {
    type: Boolean,
    default: true
  },
  width: {
    type: [String, Number]
  },
  minWidth: {
    type: [String, Number]
  },
  maxWidth: {
    type: [String, Number]
  },
  draggable: {
    type: Boolean,
    default: true
  },
  selectable: {
    type: Boolean,
    default: true
  },
  rows: {
    type: Number,
    default: 3
  }
})


const { mobile } = useDisplay()

const menu = ref(false)
watch(menu, (nv) => {
  if (!nv) {
    clearFiltered()
  }
})

const selected = ref([])
function selectItem(item) {
  clearFiltered()

  const index = selected.value.findIndex((v) => v.id == item.id)
  if (index == -1) {
    selected.value.push(item)
    if (item.warning) {
      notify({
        text: item.warning,
        color: 'warning',
        timeout: 2000,
        lowercase: true,
        width: 300
      })
    }
    return
  }

  selected.value.splice(index, 1)
}

watch(
  selected,
  () => {
    model.value = selected.value
  },
  {
    deep: true
  }
)

function isSelected(item) {
  return Boolean(selected.value.find((v) => v.id == item.id))
}


const query = ref()
const filteredItems = ref([])
function filter(query) {
  menu.value = true

  const searchQuery = query.toLowerCase()

  filteredItems.value = props.items.filter((item) => {
    const inTitle = item.title?.toLowerCase().includes(searchQuery)
    const inText = item.text?.toLowerCase().includes(searchQuery)
    const inTags = item.tags?.some((tag) => tag.toLowerCase().includes(searchQuery))

    return inTitle || inTags || inText
  })
}

const delimiters = [' ', ',']
function handleEnter() {
  if (query.value) {
    if (props.keywords) {
      const formatedStr = delimiters.reduce((acc, delimiter) => {
        return acc.replaceAll(delimiter, ';')
      }, query.value)

      const items = formatedStr
        .replace(/;+/g, ";")
        .split(';');

      items.forEach(item => {
        if (item.length) {
          selected.value.push({
            id: self.crypto.randomUUID(),
            title: item,
            selected: false
          })
        }
      })
    } else {
      selected.value.push({
        id: self.crypto.randomUUID(),
        title: query.value,
        selected: false
      })
    }
  }

  clearFiltered()
}

function toggleMenu() {
  menu.value = true
}

function clearFiltered() {
  query.value = ''
  filteredItems.value.length = 0
}

const filterMenu = ref(false)
const menuPosition = ref([])
function showFilterMenu(e) {
  if (!props.filtersMenu?.length) return

  menuPosition.value.length = 0
  menuPosition.value.push(e.clientX)
  menuPosition.value.push(e.clientY)

  filterMenu.value = !filterMenu.value
}

function applyFilter(text) {
  query.value = text
  filter(text)
}

function highlightResult(text) {
  const queryText = query.value?.toLowerCase()
  const lowerText = text.toLowerCase()

  if (lowerText.includes(queryText)) {
    const highlightedText = text.replace(
      new RegExp(`(${queryText})`, 'gi'),
      '<span class="v-combobox__mask">$1</span>'
    )
    return highlightedText
  }

  return `<span class="v-combobox__unmask">${text}</span>`
}

const combobox = useTemplateRef('combobox')
onMounted(() => {
  const slideContent = combobox.value?.$el.querySelector('.v-slide-group__content')
  const input = combobox.value?.$el.querySelector('input')

  if (slideContent) {
    const innerDiv = slideContent.querySelector('div')
    if (innerDiv && input) {
      innerDiv.classList.add('s-field__input')
      if (props?.rows) {
        innerDiv.style = `max-height: ${props.rows * 28}px;`
      }
      innerDiv.appendChild(input)
    }
  }
})
</script>

<template>
  <v-text-field
    ref="combobox"
    :class="`s-combobox rows-${props.rows}`"
    v-model="query"
    :width="props.width"
    :min-width="props.minWidth"
    :max-width="props.maxWidth"
    density="comfortable"
    @update:modelValue="filter"
    @keyup.enter="handleEnter"
    @click="toggleMenu"
    >
    <s-chips
      v-model="selected"
      :force="!mobile"
      :closable="props.closable"
      :textField="selectedField"
      :draggable="draggable"
      :filter="selectable"
    ></s-chips>

    <template v-if="prependIcon" #prepend-inner>
      <v-icon  @click.stop="showFilterMenu">{{ props.prependIcon }} </v-icon>
      <v-menu v-model="filterMenu" :target="menuPosition">
        <v-list class="s-list">
          <v-list-item
            v-for="filter in props.filtersMenu"
            :key="filter"
            @click="applyFilter(filter)"
            >{{ filter }}</v-list-item
          >
        </v-list>
      </v-menu>
    </template>

    <template #append-inner>
      <div class="carret">
        <v-icon v-show="!menu">mdi-menu-down</v-icon>
        <v-icon v-show="menu">mdi-menu-up</v-icon>
      </div>
    </template>
    <v-menu
      class="s-combobox-filter"
      v-model="menu"
      target="parent"
      :close-on-content-click="false"
      max-height="192"
      content-class="v-combobox__content"
      transition="fade-transition"
      >
      <v-list class="ma-0" color="success" select-strategy="independent" selectable>
        <v-list-item
          v-for="item in query ? filteredItems : items"
          :key="item.id"
          :active="isSelected(item)"
          :height="48"
          @click="selectItem(item)"
        >
        <v-checkbox
            color="success"
            class="s-combobox__checkbox"
            defaults-target="parent"
            :model-value="isSelected(item)"
            :ripple="false"
          >
            <template #label>
              <div
                class="title-color text-truncate text-label"
                style="max-width: 30ch;"
                v-html="highlightResult(item[props.optionField])"
                @click="menu=false"></div>
            </template>
          </v-checkbox>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-text-field>
</template>

<style lang="scss" scoped>
.title-color {
  color: rgba(var(--v-theme-on-background), var(--v-high-emphasis-opacity));
}
</style>

<style lang="scss">
.s-combobox {
  .v-field__prepend-inner,
  .v-field__append-inner {
    align-items: center !important;
    cursor: pointer;
  }

  .v-field__input {
    min-height: 50px;
  }

  .v-chip {
    max-height: 24px;
  }

  .v-slide-group__content input {
    flex: 1 1;
  }

  .s-field__input {
    display: flex;
    flex-wrap: wrap;
    column-gap: 2px;
    align-items: center;
    min-width: 100px;
    position: relative;
    width: 100%;
    overflow-y: auto;
    scrollbar-width: thin;
    max-height: unset !important;
    padding-bottom: 6px;
  }
  .v-slide-group {
    width: 100%;
  }
}

.carret {
  cursor: pointer;
}

.s-combobox-filter {
  .v-label {
    opacity: unset;
  }
}

.s-combobox__checkbox .v-label {
  text-transform: unset !important;
}
</style>