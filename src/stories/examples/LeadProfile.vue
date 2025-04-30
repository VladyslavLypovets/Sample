<script setup>
import { ref, watch, inject } from 'vue'
import SForm from '@/components/SForm.vue'
import SPhoneField from '@/components/SPhoneField.vue'
import SEmailField from '@/components/SEmailField.vue'
import SLeadNameField from '@/components/SLeadNameField.vue'
import UaCompanyNameField from '@/components/UaCompanyNameField.vue'
import SSiteField from '@/components/SSiteField.vue'
import SNumericField from '@/components/SNumericField.vue'
import { VueDraggable } from 'vue-draggable-plus'
import { formatPhonePretty } from '@/utils/phoneFormat'

const vListModel = ref([])
const notify = inject('notify')
const confirmDialog = inject('confirmDialog')
const x = ref(0)
const y = ref(0)

watch(vListModel, (newValue, oldValue) => {
  if (newValue.length > 1 || oldValue.length === 0) {
    const opened = newValue.filter((item) => item !== oldValue?.[0])[0]
    if (canOpen(opened)) {
      vListModel.value = [opened]
    } else {
      vListModel.value = []
    }
  }
})

function canOpen(value) {
  if (value === 'phones') {
    return phoneList.value.length > 0
  }
  if (value === 'emails') {
    return emailList.value.length > 0
  }
  if (value === 'names') {
    return namesList.value.length > 0
  }
  if (value === 'companies') {
    return companiesList.value.length > 0
  }
  if (value === 'sites') {
    return sitesList.value.length > 0
  }
  if (value === 'sources') {
    return sourceList.value.length > 0
  }
  if (value === 'priority') {
    return true
  }
}

function trigger(value) {
    if (value === 'phones') {
        addPhoneVisible.value = true
    }
    if (value === 'emails') {
        addEmailVisible.value = true
    }
    if(value === 'names') {
        addNameVisible.value = true
    }
    if(value === 'companies') {
        addCompanyVisible.value = true
    }
    if(value === 'sites') {
        addSiteVisible.value = true
    }
    if(value === 'sources') {
        editSourceVisible.value = true
        editSourceValue.value = sourceList.value[0]?.text || ''
    }
}

function copy(text, message) {
  navigator.clipboard.writeText(text).then(() => {
    notify({
      text: message,
      color: 'primary',
      timeout: 1500,
      lowercase: true,
      width: 400
    })
  })
}

function share({title, text, url}) {
  if (navigator.share) {
    navigator.share({
      title,
      text,
      url
    })
    .then(() => console.log('Успіх'))
    .catch((err) => console.error(err));
  } else {
    alert('Поділитися неможливо: браузер не підтримує Web Share API');
  }
}


const nameCopyMessage = 'Ім’я скопійовано до буферу обміну'
const addNameVisible = ref(false)
const editNameVisible = ref(false)
const nameMenu = ref({
  status: false,
  active: null
})
const namesList = ref([
    {
        id: 0,
        text: 'прб Савицький Андріан ІскКиївщини'
    },
    {
        id: 1,
        text: 'Потапенко Іван Іванович'
    },
    {
        id: 2,
        text: 'Мотуз Сергій Степанович'
    },
])
const newNameRules = [
  (value) => {
    if (value) return true
    return 'заповніть'
  },
]
const newName = ref('')
function addName() {
    namesList.value = [
    ...namesList.value,
    {
      id: +new Date(),
      text: newName.value
    }
  ]
  newName.value = ''
}
const editNameValue = ref({})
function editName() {
    namesList.value = namesList.value.map((name) =>
        name.id === editNameValue.value.id ? editNameValue.value : name
    )
}
function openEditName(val) {
  editNameVisible.value = true
  editNameValue.value = { ...val }
}
async function deleteName(name) {
  let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені що хочете видалити ЦЕ ІМ’Я?',
    width: 600,
    height: 'auto'
  })

  if (confirm) {
    namesList.value = namesList.value.filter((nam) => nam.id !== name.id)
  }
}
function openAbsoluteMenuName(event, element) {
    x.value = event.clientX
    y.value = event.clientY
    nameMenu.value = {
        status: true,
        active: element
    }
}

const siteCopyMessage = 'Посилання скопійовано до буферу обміну'
const addSiteVisible = ref(false)
const siteMenu = ref({
  status: false,
  active: null
})
const sitesList = ref([
    {
        id: 0,
        text: 'site-1.com.ua'
    },
    {
        id: 1,
        text: 'site-2.com.ua'
    },
    {
        id: 2,
        text: 'site-3.com.ua'
    },
])
const newSite = ref('')
function addSite() {
    sitesList.value = [
    ...sitesList.value,
    {
      id: +new Date(),
      text: newSite.value
    }
  ]
  newSite.value = ''
}
async function deleteSite(site) {
  let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені що хочете видалити ЦЕЙ САЙТ?',
    width: 600,
    height: 'auto'
  })

  if (confirm) {
    sitesList.value = sitesList.value.filter((sit) => sit.id !== site.id)
  }
}
function openURL(url) {
    if (!/^https?:\/\//i.test(url)) {
        window.open('https://' + url, '_blank');
        return
    }
    window.open(url, '_blank');
}
function openAbsoluteMenuSite(event, element) {
    x.value = event.clientX
    y.value = event.clientY
    siteMenu.value = {
        status: true,
        active: element
    }
}


const sourceCopyMessage = 'Джерело скопійовано до буферу обміну'
const editSourceVisible = ref(false)
const sourceMenu = ref({
  status: false,
  active: null
})
const sourceList = ref([
])
const sourceItems = ref(['перше джерело', 'друге джерело', '3 джерело'])
const editSourceValue = ref('')
function editSource() {
    sourceList.value = [
    {
      id: +new Date(),
      text: editSourceValue.value
    }
  ]
  editSourceValue.value = ''
}
const newSourceRules = [
  (value) => {
    if (value) return true
    return 'заповніть'
  },
]
async function deleteSource(source) {
  let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені що хочете видалити ЦЕ ДЖЕРЕЛО?',
    width: 600,
    height: 'auto'
  })

  if (confirm) {
    sourceList.value = sourceList.value.filter((sourc) => sourc.id !== source.id)
  }
}
function openAbsoluteMenuSource(event, element) {
    x.value = event.clientX
    y.value = event.clientY
    sourceMenu.value = {
        status: true,
        active: element
    }
}

const companyNameCopyMessage = 'Ім’я компанії скопійовано до буферу обміну'
const companyEDRPUCopyMessage = 'ЄДРПОУ скопійовано до буферу обміну'
const addCompanyVisible = ref(false)
const companyMenu = ref({
  status: false,
  active: {
    edrpu: '',
    name: ''
  }
})
const companiesList = ref([
    {
        id: 0,
        name: 'ТОВ ПЕРША КОМПАНІЯ',
        edrpu: '1111111111'
    },
    {
        id: 1,
        name: 'ТОВ ДРУГА КОМПАНІЯ',
        edrpu: '2222222222'
    }
])
const newCompanyRules = [
  (value) => {
    if (value) return true
    return 'заповніть'
  },
]
const newCompany = ref({
    name: '',
    edrpu: ''
})
function addCompany() {
    companiesList.value = [
    ...companiesList.value,
    {
      id: +new Date(),
      name: newCompany.value.name,
      edrpu: newCompany.value.edrpu
    }
  ]
  newCompany.value = {
    name: '',
    edrpu: ''
  }
}
async function deleteCompany(company) {
  let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені що хочете видалити ЦЮ КОМПАНІЮ?',
    width: 600,
    height: 'auto'
  })

  if (confirm) {
    companiesList.value = companiesList.value.filter((comp) => comp.id !== company.id)
  }
}
function openAbsoluteMenuCompany(event, element) {
    x.value = event.clientX
    y.value = event.clientY
    companyMenu.value = {
        status: true,
        active: element
    }
}



const addPhoneVisible = ref(false)
const phoneCopyMessage = 'Телефон скопійовано до буферу обміну'
const phoneList = ref([
  {
    id: 0,
    text: '+380971111111'
  },
  {
    id: 1,
    text: '+380972222222'
  },
  {
    id: 2,
    text: '+380973333333'
  },
  {
    id: 3,
    text: '+380974444444'
  },
  {
    id: 4,
    text: '+380975555555'
  },
  {
    id: 5,
    text: '+380976666666'
  },
  {
    id: 6,
    text: '+380977777777'
  },
  {
    id: 7,
    text: '+380978888888'
  },
  {
    id: 8,
    text: '+380979999999'
  }
])
const phoneMenu = ref({
  status: false,
  active: null
})
const newPhone = ref('')
const newPhoneRules = [
  (value) => {
    if (value) return true
    return 'заповніть'
  },
  (value) => {
    if (value.length === 19) return true
    return 'Введіть номер повністю'
  }
]
function addPhone() {
  const isAlreadyExist = !!phoneList.value.find((phone) => phone.text === newPhone.value)
  if (isAlreadyExist) {
    notify({
      text: 'доданий номер телефону вже використовується!',
      color: 'warning',
      timeout: 1500,
      lowercase: true,
      width: 400
    })
    return false
  }
  phoneList.value = [
    ...phoneList.value,
    {
      id: +new Date(),
      text: newPhone.value
    }
  ]
  newPhone.value = ''
}
async function deletePhone(phone) {
  let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені що хочете видалити ТЕЛЕФОН?',
    width: 600,
    height: 'auto'
  })

  if (confirm) {
    phoneList.value = phoneList.value.filter((ph) => ph.id !== phone.id)
  }
}
function openAbsoluteMenuPhone(event, element) {
    x.value = event.clientX
    y.value = event.clientY
    phoneMenu.value = {
        status: true,
        active: element
    }
}


const addEmailVisible = ref(false)
const editEmailVisible = ref(false)
const emailCopyMessage = 'Електронну пошту скопійовано до буферу обміну'
const emailList = ref([
  {
    id: 0,
    text: 'email_111@ukr.net'
  },
  {
    id: 1,
    text: 'email_222@ukr.net'
  },
  {
    id: 2,
    text: 'email_333@ukr.net'
  },
  {
    id: 3,
    text: 'email_444@ukr.net'
  },
  {
    id: 4,
    text: 'email_555@ukr.net'
  }
])
const emailMenu = ref({
  status: false,
  active: null
})
const newEmail = ref('')
const editEmailValue = ref('')
const emailRules = [
  (value) => {
    if (value) return true
    return 'заповніть'
  }
]
function addEmail() {
  emailList.value = [
    ...emailList.value,
    {
      id: +new Date(),
      text: newEmail.value
    }
  ]
  newEmail.value = ''
}
async function deleteEmail(email) {
  let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені що хочете видалити ПОШТУ?',
    width: 600,
    height: 'auto'
  })

  if (confirm) {
    emailList.value = emailList.value.filter((em) => em.id !== email.id)
  }
}
function openEditEmail(val) {
  editEmailVisible.value = true
  editEmailValue.value = { ...val }
}
function editEmail() {
  emailList.value = emailList.value.map((email) =>
    email.id === editEmailValue.value.id ? editEmailValue.value : email
  )
}
function openAbsoluteMenuEmail(event, element) {
    x.value = event.clientX
    y.value = event.clientY
    emailMenu.value = {
        status: true,
        active: element
    }
}

const priority = ref()
</script>
<template>
  <s-form class="mx-4" width="420" variant="edit" titleOff cardTextClass="pa-0" height="600">
    <template #activator="{ props }">
      <s-btn v-bind="props" width="160">
        <v-icon>mdi-card-account-phone-outline</v-icon>
      </s-btn>
    </template>
    <v-list class="s-list lead-profile-list" :selectable="false" v-model:opened="vListModel">
      <v-list-group value="names" collapse-icon="" expand-icon="">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template #prepend>
              <v-icon size="32">mdi-account-multiple</v-icon>
            </template>
            <div class="d-flex justify-space-between align-center">
              <h4 class="text-subtitle-1">ІМЕНА</h4>
              <v-icon
                size="24"
                class="list-icon"
                v-if="namesList.length && !vListModel.find((val) => val === 'names')"
              >
                mdi-chevron-down
              </v-icon>
              <v-icon v-else size="24" class="list-icon" @click.stop="trigger('names')"
                >mdi-plus</v-icon
              >
            </div>
          </v-list-item>
        </template>
        <VueDraggable v-model="namesList" handle=".drag-icon" class="border-b">
          <v-list-item
            v-for="name in namesList"
            :key="name.id"
            active-class="not-selected"
            :title="name.text"
            @contextmenu.prevent="openAbsoluteMenuName($event, name)"
            >
            <template #prepend>
              <v-icon class="drag-icon" v-if="namesList.length > 1" size="32"
                >mdi-drag-vertical</v-icon
              >
            </template>
          </v-list-item>
        </VueDraggable>
      </v-list-group>
      <v-list-group value="phones" collapse-icon="" expand-icon="">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template #prepend>
              <v-icon size="32">mdi-phone</v-icon>
            </template>
            <div class="d-flex justify-space-between align-center">
              <h4 class="text-subtitle-1">ТЕЛЕФОНИ</h4>
              <v-icon
                size="24"
                class="list-icon"
                v-if="phoneList.length && !vListModel.find((val) => val === 'phones')"
              >
                mdi-chevron-down
              </v-icon>
              <v-icon v-else size="24" class="list-icon" @click.stop="trigger('phones')"
                >mdi-plus</v-icon
              >
            </div>
          </v-list-item>
        </template>
        <VueDraggable v-model="phoneList" handle=".drag-icon" class="border-b">
          <v-list-item
            v-for="phone in phoneList"
            :key="phone.id"
            active-class="not-selected"
            :title="formatPhonePretty(phone.text)"
            @contextmenu.prevent="openAbsoluteMenuPhone($event, phone)"
          >
            <template #prepend>
              <v-icon class="drag-icon" v-if="phoneList.length > 1" size="32"
                >mdi-drag-vertical</v-icon
              >
            </template>
          </v-list-item>
        </VueDraggable>
      </v-list-group>
      <v-list-group value="emails" collapse-icon="" expand-icon="">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template #prepend>
              <v-icon size="32">mdi-email</v-icon>
            </template>
            <div class="d-flex justify-space-between align-center">
              <h4 class="text-subtitle-1">ЕЛЕКТРОННІ ПОШТИ</h4>
              <v-icon
                size="24"
                class="list-icon"
                v-if="emailList.length && !vListModel.find((val) => val === 'emails')"
              >
                mdi-chevron-down
              </v-icon>
              <v-icon v-else size="24" class="list-icon" @click.stop="trigger('emails')"
                >mdi-plus</v-icon
              >
            </div>
          </v-list-item>
        </template>
        <VueDraggable v-model="emailList" handle=".drag-icon" class="border-b">
          <v-list-item
            v-for="email in emailList"
            :key="email.id"
            :title="email.text"
            active-class="not-selected"
            @contextmenu.prevent="openAbsoluteMenuEmail($event, email)"
          >
            <template #prepend>
              <v-icon class="drag-icon" v-if="emailList.length > 1" size="32"
                >mdi-drag-vertical</v-icon
              >
            </template>
          </v-list-item>
        </VueDraggable>
      </v-list-group>
      <v-list-group value="companies" collapse-icon="" expand-icon="">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template #prepend>
              <v-icon size="32">mdi-domain</v-icon>
            </template>
            <div class="d-flex justify-space-between align-center">
              <h4 class="text-subtitle-1">КОМПАНІЇ</h4>
              <v-icon
                size="24"
                class="list-icon"
                v-if="companiesList.length && !vListModel.find((val) => val === 'companies')"
              >
                mdi-chevron-down
              </v-icon>
              <v-icon v-else size="24" class="list-icon" @click.stop="trigger('companies')"
                >mdi-plus</v-icon
              >
            </div>
          </v-list-item>
        </template>
        <VueDraggable v-model="companiesList" handle=".drag-icon" class="border-b">
          <v-list-item
            v-for="company in companiesList"
            :key="company.id"
            active-class="not-selected"
            :title="company.name"
            @contextmenu.prevent="openAbsoluteMenuCompany($event, company)"
            >
            <template #prepend>
              <v-icon class="drag-icon" v-if="companiesList.length > 1" size="32"
                >mdi-drag-vertical</v-icon
              >
            </template>
            <h5 class="text-caption">{{ company.edrpu }}</h5>
          </v-list-item>
        </VueDraggable>
      </v-list-group>
      <v-list-group value="sites" collapse-icon="" expand-icon="">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template #prepend>
              <v-icon size="32">mdi-web</v-icon>
            </template>
            <div class="d-flex justify-space-between align-center">
              <h4 class="text-subtitle-1">САЙТИ</h4>
              <v-icon
                size="24"
                class="list-icon"
                v-if="sitesList.length && !vListModel.find((val) => val === 'sites')"
              >
                mdi-chevron-down
              </v-icon>
              <v-icon v-else size="24" class="list-icon" @click.stop="trigger('sites')"
                >mdi-plus</v-icon
              >
            </div>
          </v-list-item>
        </template>
        <VueDraggable v-model="sitesList" handle=".drag-icon" class="border-b">
          <v-list-item
            v-for="site in sitesList"
            :key="site.id"
            active-class="not-selected"
            :title="site.text"
            @contextmenu.prevent="openAbsoluteMenuSite($event, site)"
            >
            <template #prepend>
              <v-icon class="drag-icon" v-if="sitesList.length > 1" size="32"
                >mdi-drag-vertical</v-icon
              >
            </template>
          </v-list-item>
        </VueDraggable>
      </v-list-group>
      <v-list-group value="sources" collapse-icon="" expand-icon="">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template #prepend>
              <v-icon size="32">mdi-information-slab-circle-outline</v-icon>
            </template>
            <div class="d-flex justify-space-between align-center">
              <h4 class="text-subtitle-1">ДЖЕРЕЛО</h4>
              <v-icon
                size="24"
                class="list-icon"
                v-if="sourceList.length && !vListModel.find((val) => val === 'sources')"
              >
                mdi-chevron-down
              </v-icon>
              <v-icon v-else-if="sourceList.length === 1" size="24" class="list-icon" @click.stop="trigger('sources')"
                >mdi-pencil</v-icon
              >
              <v-icon v-else size="24" class="list-icon" @click.stop="trigger('sources')"
                >mdi-plus</v-icon
              >
            </div>
          </v-list-item>
        </template>
        <VueDraggable v-model="sourceList" handle=".drag-icon" class="border-b">
          <v-list-item
            v-for="source in sourceList"
            :key="source.id"
            active-class="not-selected"
            :title="source.text"
            @contextmenu.prevent="openAbsoluteMenuSource($event, source)"
            >
            <template #prepend>
              <v-icon class="drag-icon" v-if="sourceList.length > 1" size="32"
                >mdi-drag-vertical</v-icon
              >
            </template>
          </v-list-item>
        </VueDraggable>
      </v-list-group>
      <v-list-group value="priority">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template #prepend>
              <v-icon size="32">mdi-podium-gold</v-icon>
            </template>
            <div class="d-flex justify-space-between align-center">
              <h4 class="text-subtitle-1">ПРИОРИТЕТ</h4>
            </div>
          </v-list-item>
        </template>
          <v-list-item>
            <div class="d-flex justify-center">
                <v-rating
                    v-model="priority"
                    :size="38"
                    active-color="orange-lighten-1"
                ></v-rating>
            </div>
          </v-list-item>
      </v-list-group>
    </v-list>
    <v-menu v-model="phoneMenu.status" :target="[x, y]" z-index="2401">
      <v-card width="170">
        <v-list class="s-list cursor-pointer text-uppercase">
          <v-list-item @click="share({title: phoneMenu.active.text})">
            <template v-slot:prepend>
              <v-icon size="32" icon="mdi-share-variant-outline"></v-icon>
            </template>
            <v-list-item-title> ПОШИРИТИ </v-list-item-title>
          </v-list-item>
          <v-list-item @click="copy(phoneMenu.active.text, phoneCopyMessage)">
            <template #prepend>
              <v-icon>mdi-content-copy</v-icon>
            </template>
            Скопіювати
          </v-list-item>
          <v-list-item v-if="phoneList.length > 1" @click="deletePhone(phoneMenu.active)">
            <template #prepend>
              <v-icon>mdi-trash-can-outline</v-icon>
            </template>
            Видалити
          </v-list-item>
        </v-list>
      </v-card>
    </v-menu>
    <v-menu v-model="emailMenu.status" :target="[x, y]" z-index="2401">
      <v-card width="170">
        <v-list class="s-list cursor-pointer text-uppercase">
          <v-list-item @click="openEditEmail(emailMenu.active)">
            <template #prepend>
              <v-icon>mdi-pencil</v-icon>
            </template>
            Редагувати
          </v-list-item>
          <v-list-item @click="share({title: emailMenu.active.text})">
            <template v-slot:prepend>
              <v-icon size="32" icon="mdi-share-variant-outline"></v-icon>
            </template>
            <v-list-item-title> ПОШИРИТИ </v-list-item-title>
          </v-list-item>
          <v-list-item @click="copy(emailMenu.active.text, emailCopyMessage)">
            <template #prepend>
              <v-icon>mdi-content-copy</v-icon>
            </template>
            Скопіювати
          </v-list-item>
          <v-list-item @click="deleteEmail(emailMenu.active)">
            <template #prepend>
              <v-icon>mdi-trash-can-outline</v-icon>
            </template>
            Видалити
          </v-list-item>
        </v-list>
      </v-card>
    </v-menu>
    <v-menu v-model="nameMenu.status" :target="[x, y]" z-index="2401">
      <v-card width="170">
        <v-list class="s-list cursor-pointer text-uppercase">
          <v-list-item @click="openEditName(nameMenu.active)">
            <template #prepend>
              <v-icon>mdi-pencil</v-icon>
            </template>
            Редагувати
          </v-list-item>
          <v-list-item @click="copy(nameMenu.active.text, nameCopyMessage)">
            <template #prepend>
              <v-icon>mdi-content-copy</v-icon>
            </template>
            Скопіювати
          </v-list-item>
          <v-list-item @click="deleteName(nameMenu.active)">
            <template #prepend>
              <v-icon>mdi-trash-can-outline</v-icon>
            </template>
            Видалити
          </v-list-item>
        </v-list>
      </v-card>
    </v-menu>
    <v-menu v-model="companyMenu.status" :target="[x, y]" z-index="2401">
      <v-card width="240">
        <v-list class="s-list cursor-pointer text-uppercase">
          <v-list-item @click="copy(companyMenu.active.name, companyNameCopyMessage)">
            <template #prepend>
              <v-icon>mdi-content-copy</v-icon>
            </template>
            Скопіювати назву
          </v-list-item>
          <v-list-item @click="copy(companyMenu.active.edrpu, companyEDRPUCopyMessage)">
            <template #prepend>
              <v-icon>mdi-content-copy</v-icon>
            </template>
            Скопіювати ЄДРПОУ
          </v-list-item>
          <v-list-item @click="deleteCompany(companyMenu.active)">
            <template #prepend>
              <v-icon>mdi-trash-can-outline</v-icon>
            </template>
            Видалити
          </v-list-item>
        </v-list>
      </v-card>
    </v-menu>
    <v-menu v-model="siteMenu.status" :target="[x, y]" z-index="2401">
      <v-card width="240">
        <v-list class="s-list cursor-pointer text-uppercase">
          <v-list-item @click="openURL(siteMenu.active.text)">
            <template #prepend>
              <v-icon>mdi-open-in-new</v-icon>
            </template>
            Відкрити
          </v-list-item>
          <v-list-item @click="share({url: `https://siteMenu.active.text`})">
            <template v-slot:prepend>
              <v-icon size="32" icon="mdi-share-variant-outline"></v-icon>
            </template>
            <v-list-item-title> ПОШИРИТИ </v-list-item-title>
          </v-list-item>
          <v-list-item @click="copy(siteMenu.active.text, siteCopyMessage)">
            <template #prepend>
              <v-icon>mdi-content-copy</v-icon>
            </template>
            Скопіювати
          </v-list-item>
          <v-list-item @click="deleteSite(siteMenu.active)">
            <template #prepend>
              <v-icon>mdi-trash-can-outline</v-icon>
            </template>
            Видалити
          </v-list-item>
        </v-list>
      </v-card>
    </v-menu>
    <v-menu v-model="sourceMenu.status" :target="[x, y]" z-index="2401">
      <v-card width="200">
        <v-list class="s-list cursor-pointer text-uppercase">
            <v-list-item @click="trigger('sources')">
                <template #prepend>
                    <v-icon>mdi-pencil</v-icon>
                </template>
                Редагувати
          </v-list-item>
        </v-list>
      </v-card>
    </v-menu>
    <s-form
      title="Телефон"
      cardTextClass="pa-2 ma-2"
      width="440"
      height="auto"
      variant="add"
      v-model="addPhoneVisible"
      @submit="addPhone"
      @cancel="newPhone = ''"
    >
      <div>
        <div class="d-flex justify-center">
          <s-phone-field v-model="newPhone" clipboard :rules="newPhoneRules">
          </s-phone-field>
        </div>
      </div>
    </s-form>
    <s-form
      title="Можливе Ім'я"
      cardTextClass="pa-2 ma-2"
      width="484"
      height="auto"
      variant="add"
      v-model="editNameVisible"
      @submit="editName"
      @cancel="editNameValue.text = ''"
    >
      <div>
        <div class="d-flex justify-center">
          <s-lead-name-field v-model="editNameValue.text" clipboard :rules="newNameRules">
          </s-lead-name-field>
        </div>
      </div>
    </s-form>
    <s-form
      title="Компанія"
      cardTextClass="pa-2 ma-2"
      width="520"
      height="auto"
      variant="add"
      v-model="addCompanyVisible"
      @submit="addCompany"
      @cancel="newCompany.name = ''; newCompany.edrpu = ''"
    >
      <div>
        <v-row no-gutters>
            <v-col md="8" cols="12">
                <ua-company-name-field maxWidth="50ch" v-model="newCompany.name" :rules="newCompanyRules"/>
            </v-col>
            <v-col md="4" cols="12" class="d-flex justify-end">
                <s-numeric-field v-model="newCompany.edrpu" label="ЄДРПОУ" prependInnerIcon="mdi-pound" :minLength="8" :maxLength="10" maxWidth="19ch"></s-numeric-field>
            </v-col>
        </v-row>
      </div>
    </s-form>
    <s-form
      title="Можливе Ім'я"
      cardTextClass="pa-2 ma-2"
      width="484"
      height="auto"
      variant="add"
      v-model="addNameVisible"
      @submit="addName"
      @cancel="newName = ''"
    >
      <div>
        <div class="d-flex justify-center">
          <s-lead-name-field v-model="newName" clipboard :rules="newNameRules">
          </s-lead-name-field>
        </div>
      </div>
    </s-form>
    <s-form
      title="Електронна Пошта"
      cardTextClass="pa-2 ma-2"
      width="484"
      height="auto"
      variant="add"
      v-model="addEmailVisible"
      @submit="addEmail"
      @cancel="newEmail = ''"
    >
      <div>
        <s-email-field v-model="newEmail" :additional-rules="emailRules" />
      </div>
    </s-form>
    <s-form
      title="Сайт"
      cardTextClass="pa-2 ma-2"
      width="484"
      height="auto"
      variant="add"
      v-model="addSiteVisible"
      @submit="addSite"
      @cancel="newSite = ''"
    >
      <div>
        <s-site-field v-model="newSite" max-width="56ch" />
      </div>
    </s-form>
    <s-form
      title="Джерело"
      cardTextClass="pa-2 ma-2"
      width="484"
      height="auto"
      variant="add"
      v-model="editSourceVisible"
      @submit="editSource"
      @cancel="editSourceValue = ''"
    >
      <div>
        <v-combobox :items="sourceItems" v-model="editSourceValue" :rules="newSourceRules"></v-combobox>
      </div>
    </s-form>
    <s-form
      title="Електронна Пошта"
      cardTextClass="pa-2 ma-2"
      width="484"
      height="auto"
      variant="save"
      v-model="editEmailVisible"
      @submit="editEmail"
      @cancel="editEmailValue.text = ''"
    >
      <div>
        <s-email-field v-model="editEmailValue.text" :additional-rules="emailRules" />
      </div>
    </s-form>
  </s-form>
</template>

<style lang="scss">
.lead-profile-list {
  .v-chip-group .key-word-chip.v-chip.v-chip--selected:not(.v-chip--disabled) .v-chip__overlay {
    opacity: 0;
  }
  .v-list-item.v-list-item--active.not-selected {
    background-color: transparent !important;
    color: inherit !important;

    .v-list-item__overlay {
      opacity: 0;
    }
  }
  .v-list-group__items {
    max-height: 195px;
    overflow: auto;

    @media (max-width: 960px) {
      max-height: calc(100dvh - 405px);
    }
  }
}

.list-icon {
  opacity: var(--v-medium-emphasis-opacity);
  color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
}

.s-combobox-filter .v-overlay__content.v-combobox__content {
  display: none;
}

.sortable-drag {
  opacity: 0 !important;
}
@media (max-width: 960px) {
  .v-input {
    width: 100% !important;
    max-width: 100% !important;
  }
}
</style>
