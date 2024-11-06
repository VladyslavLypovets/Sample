<script setup>
import { ref, watch, useTemplateRef, onMounted } from 'vue'
import { useDisplay } from 'vuetify'
import SChips from './SChips.vue'

const model = defineModel()
const props = defineProps({
  items: {
    type: Array,
    required: true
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
  width: {
    type: [String, Number]
  },
  minWidth: {
    type: [String, Number]
  },
  maxWidth: {
    type: [String, Number]
  }
})

const { mobile } = useDisplay()

const menu = ref(false)
function toggleMenu() {
  menu.value = !menu.value
}
watch(menu, (nv) => {
  if (!nv) {
    clearFiltered()
  }
})

const selected = ref([])
function selectItem(item) {
  console.log('selectItem ', item)

  clearFiltered()

  const index = selected.value.findIndex((v) => v.id == item.id)
  if (index == -1) {
    selected.value.push(item)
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

  filteredItems.value.length = 0
  filteredItems.value = props.items.filter((item) => {
    const inTitle = item.title.toLowerCase().includes(searchQuery)
    const inTags = item.tags.some((tag) => tag.toLowerCase().includes(searchQuery))

    return inTitle || inTags
  })
}

function handleEnter() {
  if (query.value) {
    selected.value.push({
      id: self.crypto.randomUUID(),
      title: query.value,
      selected: false
    })
  }

  clearFiltered()
}

function clearFiltered() {
  query.value = ''
  filteredItems.value.length = 0
  menu.value = false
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
    class="s-combobox"
    v-model="query"
    :width="props.width"
    :min-width="props.minWidth"
    :max-width="props.maxWidth"
    density="comfortable"
    @update:modelValue="filter"
    @keyup.enter="handleEnter"
  >
    <s-chips v-model="selected" :force="!mobile" :closable="props.closable"></s-chips>

    <template v-if="prependIcon" #prepend-inner>
      <v-icon @click="showFilterMenu">{{ props.prependIcon }} </v-icon>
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
      <div @click="toggleMenu">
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
            defaults-target="parent"
            :model-value="isSelected(item)"
            :ripple="false"
            he
          >
            <template #label>
              <div class="title-color" v-html="highlightResult(item.title)"></div>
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
  }

  .v-field__input {
    min-height: 50px;
  }

  .v-chip {
    max-height: 24px;
  }

  // .v-slide-group__content {
  //   display: flex;
  //   flex-wrap: wrap;
  //   align-items: center; /* Вирівнює елементи по центру вертикально */
  // }

  .v-slide-group__content input {
    flex: 1 1;
    //min-width: 50px;
    // border: none;
    // outline: none;
    // background: transparent;
    // font-size: inherit;
  }

  // .v-field__input {
  //   row-gap: unset;
  //   column-gap: unset;
  //   min-height: unset;
  //   padding-inline: unset;
  // }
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
  }
  .v-slide-group {
    width: 100%;
  }
}

.s-combobox-filter {
  .v-label {
    opacity: unset;
  }
}
</style>
