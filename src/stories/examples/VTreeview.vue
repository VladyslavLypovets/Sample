<script setup>
import SForm from 'shared/SForm'
import { ref, inject } from 'vue'

const emit = defineEmits(['select'])

const items = ref([
  {
    "id": 1,
    "title": "спілкування",
    "type": "category",
    "children": [
      {
        "id": 2,
        "title": "вітання",
        "type": "subcategory",
        "children": [
          {
            "id": 3,
            "title": "формальне",
            "type": "group",
            "children": null
          },
          {
            "id": 4,
            "title": "неформальне",
            "type": "group",
            "children": null
          },
          {
            "id": 5,
            "title": "зустрічне",
            "type": "group",
            "children": null
          }
        ]
      },
      {
        "id": 6,
        "title": "прощання",
        "type": "subcategory",
        "children": [
          {
            "id": 7,
            "title": "типове",
            "type": "group",
            "children": null
          },
          {
            "id": 8,
            "title": "мотиваційне",
            "type": "group",
            "children": null
          },
          {
            "id": 9,
            "title": "ділове",
            "type": "group",
            "children": null
          }
        ]
      },
      {
        "id": 10,
        "title": "привітання",
        "type": "subcategory",
        "children": [
          {
            "id": 11,
            "title": "святкове",
            "type": "group",
            "children": null
          },
          {
            "id": 12,
            "title": "з днем народження",
            "type": "group",
            "children": null
          },
          {
            "id": 13,
            "title": "новорічне",
            "type": "group",
            "children": null
          },
          {
            "id": 14,
            "title": "різдвяне",
            "type": "group",
            "children": null
          },
          {
            "id": 15,
            "title": "великоднє",
            "type": "group",
            "children": null
          },
          {
            "id": 16,
            "title": "з жіночим днем",
            "type": "group",
            "children": null
          },
          {
            "id": 17,
            "title": "з днем незалежності України",
            "type": "group",
            "children": null
          }
        ]
      },
      {
        "id": 18,
        "title": "звернення",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 19,
        "title": "згода",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 20,
        "title": "мотиваційна згода",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 21,
        "title": "відмова",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 22,
        "title": "утримання",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 23,
        "title": "канцеляризми",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 24,
        "title": "прохання",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 25,
        "title": "нагадування",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 26,
        "title": "подяка",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 27,
        "title": "вибачення",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 28,
        "title": "запрошення",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 29,
        "title": "представлення",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 30,
        "title": "преамбула",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 31,
        "title": "розрада",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 32,
        "title": "зауваження",
        "type": "subcategory",
        "children": null
      }
    ]
  },
  {
    "id": 33,
    "title": "зв'язок",
    "type": "category",
    "children": [
      {
        "id": 34,
        "title": "телефони",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 35,
        "title": "електронна пошта",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 36,
        "title": "реклама",
        "type": "subcategory",
        "children": [
          {
            "id": 37,
            "title": "ініціативна",
            "type": "group",
            "children": null
          },
          {
            "id": 38,
            "title": "супутня",
            "type": "group",
            "children": null
          },
          {
            "id": 39,
            "title": "акційна",
            "type": "group",
            "children": null
          }
        ]
      }
    ]
  },
  {
    "id": 40,
    "title": "посилання",
    "type": "category",
    "children": [
      {
        "id": 41,
        "title": "документи",
        "type": "subcategory",
        "children": [
          {
            "id": 42,
            "title": "стандартний пакет",
            "type": "group",
            "children": null
          },
          {
            "id": 43,
            "title": "повний пакет",
            "type": "group",
            "children": null
          }
        ]
      },
      {
        "id": 44,
        "title": "сайти",
        "type": "subcategory",
        "children": null
      }
    ]
  },
  {
    "id": 45,
    "title": "кореспонденція",
    "type": "category",
    "children": [
      {
        "id": 46,
        "title": "для листування",
        "type": "subcategory",
        "children": null
      },
      {
        "id": 47,
        "title": "для відправлень",
        "type": "subcategory",
        "children": null
      }
    ]
  },
  {
    "id": 48,
    "title": "місцезнаходження",
    "type": "category",
    "children": [
      {
        "id": 49,
        "title": "база",
        "type": "subcategory",
        "children": null
      }
    ]
  },
  {
    "id": 50,
    "title": "банківські реквізити",
    "type": "category",
    "children": null
  },
  {
    "id": 51,
    "title": "спецсимволи",
    "type": "category",
    "children": null
  }
])

const contextMenu = ref(false)
const addCategoryOpen = ref(false)
const x = ref(0)
const y = ref(0)
const activeDirectory = ref(null)
const newCategoryName = ref('')
function onRightClick(event, item) {
  x.value = event.clientX
  y.value = event.clientY
  contextMenu.value = true
  activeDirectory.value = JSON.parse(JSON.stringify(item))
}

function updateTreeItemById(id, updater) {
  return !!traverseTree(items.value, item => {
    if (item.id === id) {
      updater(item)
      return true
    }
    return null
  })
}

function addNewCategory() {
  const type = activeDirectory.value.type === 'category' ? 'subcategory' : 'group'
  const newCategory = {
    type,
    id: +new Date(),
    title: newCategoryName.value,
    children: null
  }
  updateTreeItemById(
    activeDirectory.value.id,
    (item) => {
      if (item.children) {
        item.children.push(newCategory)
      } else {
        item.children = [newCategory]
      }
    }
  )

  activeDirectory.value = null
  addCategoryOpen.value = false
}

const renameCategoryOpen = ref(false)
function renameCategory() {
  updateTreeItemById(
    activeDirectory.value.id,
    (item) => {
      item.title = activeDirectory.value.title
    }
  )
}

const confirmDialog = inject('confirmDialog')
async function confirmDelete() {
    let confirm = await confirmDialog({
        title: 'Підтвердіть видалення',
        message: `Ви дійсно бажаєте видалити категорію ${activeDirectory.value.title}?`,
        width: 600,
        height: 'auto'
    })

    if (confirm) {
      removeItemById(items.value, activeDirectory.value.id)
    }
    return false
}

function removeItemById(items, id) {
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.id === id) {
      items.splice(i, 1);
      return true;
    }
    if (item.children) {
      const removed = removeItemById(item.children, id);
      if (removed) {
        if (item.children.length === 0) {
          item.children = null;
        }
        return true;
      }
    }
  }
  return false;
}

const vTreeviewModel = ref([])
// close all other folders
function updateVTreeview(event) {
    const lastId = event[event.length - 1]
    vTreeviewModel.value = getPath(lastId)
}

// get path to element by id
function getPath(id) {
  const found = traverseTree(items.value, (item, parents) => {
    if (item.id === id) return [...parents.map(p => p.id), item.id]
    return null
  })
  return found
}


function getItemById(id) {
  return traverseTree(items.value, item => item.id === id ? item : null)
}

function traverseTree(
  items,
  onVisit,
  parents = []
) {
  for (const item of items) {
    const result = onVisit(item, parents)
    if (result) return result

    if (item.children) {
      const found = traverseTree(item.children, onVisit, [...parents, item])
      if (found) return found
    }
  }
  return null
}

function updateActivated(ids) {
    if(ids.length) {
        emit('select', getItemById(ids[0]).title)
        console.log(getItemById(ids[0]).title)
    }
}

function clickOpen(item) {
    emit('select', getItemById(item.id).title)
}
</script>
<template>
    <v-treeview
        :items="items"
        item-value="id"
        activatable
        open-on-click
        v-model:opened="vTreeviewModel"
        @update:opened="updateVTreeview"
        @click:open="clickOpen"
        @update:activated="updateActivated"
    >
        <template #prepend="{ item, isOpen }">
            <div
                @contextmenu.prevent="onRightClick($event, item)"
                style="display: flex; align-items: center"
            >
                <span class="v-list-item__prepend">
                    <v-icon :icon="isOpen ? 'mdi-folder-open' : 'mdi-folder'" size="28"></v-icon>
                </span>
                <span style="margin-left: 8px">{{ item.title }}</span>
            </div>
        </template>
        <template #title>
        </template>
    </v-treeview>
    <v-menu v-model="contextMenu" :target="[x, y]" attach>
        <v-card width="250">
            <v-list class="s-list cursor-pointer text-uppercase">
            <v-list-item @click="addCategoryOpen = true">
                <template #prepend>
                <v-icon >mdi-plus</v-icon>
                </template>
                ДОДАТИ КАТЕГОРІЮ
            </v-list-item>
            <v-list-item @click="renameCategoryOpen = true">
                <template #prepend>
                <v-icon >mdi-pencil</v-icon>
                </template>
                ПЕРЕЙМЕНУВАТИ
            </v-list-item>
            <v-list-item @click="confirmDelete()">
                <template #prepend>
                <v-icon >mdi-trash-can</v-icon>
                </template>
                ВИДАЛИТИ
            </v-list-item>
            </v-list>
        </v-card>
    </v-menu>
    <s-form
        title="Нова Категорія"
        width="400px"
        height="auto"
        v-model="addCategoryOpen"
        variant="add"
        manualClose
        @submit="addNewCategory"
        @close="activeDirectory = null"
    >
            <v-text-field
                label="Назва категорії"
                v-model="newCategoryName"
                :rules="[(v) => !!v || 'Введіть значення',]"
            ></v-text-field>
    </s-form>
    <s-form
        title="Додати Категорію"
        width="400px"
        height="auto"
        v-model="addCategoryOpen"
        variant="add"
        manualClose
        @submit="addNewCategory"
        @close="activeDirectory = null"
    >
        <v-text-field
            label="Назва"
            v-model="newCategoryName"
            :rules="[(v) => !!v || 'Введіть значення',]"
        ></v-text-field>
    </s-form>
    <s-form
        title="Перейменувати Категорію"
        width="400px"
        height="auto"
        v-model="renameCategoryOpen"
        variant="add"
        @submit="renameCategory"
        @close="activeDirectory = null"
        >
        <v-text-field
            label="Назва"
            v-model="activeDirectory.title"
            :rules="[(v) => !!v || 'Введіть значення']"
        ></v-text-field>
    </s-form>
</template>
