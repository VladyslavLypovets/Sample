<script setup>
import {ref, watch, inject} from 'vue'
import SForm from '@/components/SForm.vue'
import SCombobox from '@/components/SCombobox.vue' 
import SPhoneField from '@/components/SPhoneField.vue'
import SEmailField from '@/components/SEmailField.vue'
import { VueDraggable } from 'vue-draggable-plus'
import {formatPhonePretty} from '@/utils/phoneFormat'

const phoneCopyMessage = 'Телефон скопійовано до буферу обміну'
const emailCopyMessage = 'Електронну пошту скопійовано до буферу обміну'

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
    },
])

const emailList = ref([
    {
        id: 0,
        text: 'email_111@ukr.net',
    },
    {
        id: 1,
        text: 'email_222@ukr.net',
    },
    {
        id: 2,
        text: 'email_333@ukr.net',
    },
    {
        id: 3,
        text: 'email_444@ukr.net',
    },
    {
        id: 4,
        text: 'email_555@ukr.net',
    },
])

const keyWords = ref([
    {
        id: 0,
        title: 'ключ-1',
        selected: true
    },
    {
        id: 1,
        title: 'ключ-2',
        selected: true
    },
    {
        id: 2,
        title: 'ключ-3',
        selected: true
    },
    {
        id: 3,
        title: 'ключ-4',
        selected: true
    },
    {
        id: 4,
        title: 'ключ-5',
        selected: true
    },
    {
        id: 5,
        title: 'ключ-6',
        selected: true
    },
    {
        id: 6,
        title: 'ключ-7',
        selected: true
    },
    {
        id: 7,
        title: 'ключ-8',
        selected: true
    },
    {
        id: 8,
        title: 'ключ-9',
        selected: true
    },
    {
        id: 9,
        title: 'ключ-10',
        selected: true
    },
    {
        id: 10,
        title: 'ключ-11',
        selected: true
    },
    {
        id: 11,
        title: 'ключ-12',
        selected: true
    },
])

// const phoneList = ref([])
// const emailList = ref([])
// const keyWords = ref([])

const vListModel = ref([])

const notify = inject('notify')
const confirmDialog = inject('confirmDialog')
const editKeywordsVisible = ref(false)
const addPhoneVisible = ref(false)
const addEmailVisible = ref(false)
const editEmailVisible = ref(false)

const phoneMenu = ref({
    status: false,
    active: null
})
const emailMenu = ref({
    status: false,
    active: null
})
const x = ref(0)
const y = ref(0)

function openAbsoluteMenu(event, menu, element) {
  x.value = event.clientX
  y.value = event.clientY
  if (menu === 'phone') {
    phoneMenu.value = {
        status: true,
        active: element
    }
  } else {
    emailMenu.value = {
        status: true,
        active: element
    }
  }
}


watch(vListModel, (newValue, oldValue) => {
    if (newValue.length > 1 || oldValue.length === 0) {
        const opened = newValue.filter(item => item !== oldValue?.[0])[0]
        if (canOpen(opened)) {
            vListModel.value = [opened]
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
    if (value === 'keywords') {
        return keyWords.value.length > 0
    }
}

function trigger(value) {
    if(value === 'phones') {
        addPhoneVisible.value = true
    }
    if(value === 'emails') {
        addEmailVisible.value = true
    }
    if (value === 'keywords') {
        keywordEditValue.value = [...keyWords.value]
        editKeywordsVisible.value = true
    }
}

function copy(phone, message) {
    navigator.clipboard.writeText(phone.text).then(() => {
        notify({
        text: message,
        color: 'primary',
        timeout: 1500,
        lowercase: true,
        width: 400
        })
    })
}

async function deletePhone (phone) {
    let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені що хочете видалити Телефон?',
    width: 600,
    height: 'auto'
  })

  if (confirm) {
    phoneList.value = phoneList.value.filter(ph => ph.id !== phone.id)
  }
}

async function deleteEmail (email) {
    let confirm = await confirmDialog({
    title: 'Підтвердіть видалення',
    message: 'Ви впевнені що хочете видалити Пошту?',
    width: 600,
    height: 'auto'
  })

  if (confirm) {
    emailList.value = emailList.value.filter(em => em.id !== email.id)
  }
}

const newPhone = ref('')
const newPhoneRules = [
    value => {
      if (value) return true
      return 'заповніть'
    },
    value => {
        console.log(value.length)
        if (value.length === 19) return true
        return 'Введіть номер повністю'
    }
]
function addPhone() {
    const isAlreadyExist = !!phoneList.value.find(phone => phone.text === newPhone.value)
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
    phoneList.value = [...phoneList.value, {
        id: +new Date(),
        text: newPhone.value
    }]
    newPhone.value = ''
}

const newEmail = ref('')
const emailRules = [
    value => {
      if (value) return true
      return 'заповніть'
    }
]
function addEmail() {
    emailList.value = [...emailList.value, {
        id: +new Date(),
        text: newEmail.value
    }]
    newEmail.value = ''
}

const editEmailValue = ref('')
function openEditEmail(val) {
    editEmailVisible.value = true
    editEmailValue.value = {...val}
}
function editEmail() {
    emailList.value = emailList.value.map(email => 
        email.id === editEmailValue.value.id 
            ? editEmailValue.value
            : email
    )

}

const keywordEditValue = ref([])
function addKeywords() {
    keyWords.value = [...keywordEditValue.value]
    keywordEditValue.value = []
}

</script>
<template>
    <s-form class="mx-4" width="420" variant="edit" titleOff cardTextClass="pa-0" height="600">
        <template #activator="{ props }">
            <s-btn v-bind="props" width="160">
                <v-icon>mdi-card-account-details-outline</v-icon>
            </s-btn>
        </template>
        <v-list class="s-list profile-list" :selectable="false" v-model:opened="vListModel">
            <v-list-group
                value="phones"
                class="border-b"
                collapse-icon=""
                expand-icon=""
            >
                <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props">
                        <template #prepend>
                            <v-icon size="32">mdi-phone</v-icon>
                        </template>
                        <div class="d-flex justify-space-between align-center">
                            <h4 class="text-subtitle-1">ТЕЛЕФОНИ</h4>
                            <v-icon size="24" class="list-icon" v-if="phoneList.length && !vListModel.find(val => val === 'phones')">
                                mdi-chevron-down
                            </v-icon>
                            <v-icon v-else size="24" class="list-icon" @click.stop="trigger('phones')">mdi-plus</v-icon>
                        </div>
                    </v-list-item>
                </template>
                <VueDraggable v-model="phoneList" handle=".drag-icon">
                    <v-list-item
                        v-for="phone in phoneList"
                        :key="phone.id"
                        active-class="not-selected"
                        :title="formatPhonePretty(phone.text)"
                        @contextmenu.prevent="openAbsoluteMenu($event, 'phone', phone)"
                        >
                        <template #prepend>
                            <v-icon class="drag-icon" v-if="phoneList.length > 1" size="32">mdi-drag-vertical</v-icon>
                        </template>
                    </v-list-item>
                </VueDraggable>
            </v-list-group>
            <v-list-group
                value="emails"
                class="border-b"
                collapse-icon=""
                expand-icon=""
            >
                <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props">
                        <template #prepend>
                            <v-icon size="32">mdi-email</v-icon>
                        </template>
                        <div class="d-flex justify-space-between align-center">
                            <h4 class="text-subtitle-1">ЕЛЕКТРОННІ ПОШТИ</h4>
                            <v-icon size="24" class="list-icon" v-if="emailList.length && !vListModel.find(val => val === 'emails')">
                                mdi-chevron-down
                            </v-icon>
                            <v-icon v-else size="24" class="list-icon" @click.stop="trigger('emails')">mdi-plus</v-icon>
                        </div>
                    </v-list-item>
                </template>
                <VueDraggable v-model="emailList" handle=".drag-icon">
                    <v-list-item
                        v-for="email in emailList"
                        :key="email.id"
                        :title="email.text"
                        active-class="not-selected"
                        @contextmenu.prevent="openAbsoluteMenu($event, 'email', email)"
                    >
                        <template #prepend>
                            <v-icon class="drag-icon" v-if="emailList.length > 1" size="32">mdi-drag-vertical</v-icon>
                        </template>
                    </v-list-item>
                </VueDraggable>
            </v-list-group>

            <v-list-group
                value="keywords"
                class=""
                collapse-icon=""
                expand-icon=""
            >
                <template v-slot:activator="{ props }">
                    <v-list-item v-bind="props" >
                        <template #prepend>
                            <v-icon size="32">mdi-tag-multiple</v-icon>
                        </template>
                        <div class="d-flex justify-space-between align-center">
                            <h4 class="text-subtitle-1">КЛЮЧОВІ СЛОВА</h4>
                            <v-icon size="24" class="list-icon" v-if="keyWords.length && !vListModel.find(val => val === 'keywords')">
                                mdi-chevron-down
                            </v-icon>
                            <v-icon v-else size="24" class="list-icon" @click.stop="trigger('keywords')">mdi-plus</v-icon>
                        </div>
                    </v-list-item>
                </template>
                <div class="px-3 py-2">
                    <v-chip-group
                        class="s-chips"
                        multiple
                        column
                    >
                        <v-chip
                            v-for="word in keyWords"
                            :key="word.id"
                            class="key-word-chip"
                        >
                            <span class="text-truncate">{{ word.title }}</span>
                        </v-chip>
                    </v-chip-group>
                </div>
            </v-list-group>
        </v-list>
        <v-menu v-model="phoneMenu.status" :target="[x, y]">
            <v-card width="170">
                <v-list class="s-list cursor-pointer text-uppercase">
                    <v-list-item @click="copy(phoneMenu.active, phoneCopyMessage)">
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
        <v-menu v-model="emailMenu.status" :target="[x, y]">
            <v-card width="170">
                <v-list class="s-list cursor-pointer text-uppercase">
                    <v-list-item  @click="openEditEmail(emailMenu.active)">
                        <template #prepend>
                            <v-icon>mdi-pencil</v-icon>
                        </template>
                        Редагувати
                    </v-list-item>
                    <v-list-item @click="copy(emailMenu.active, emailCopyMessage)">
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
        <s-form
            title="Ключові Слова"
            cardTextClass="pa-2 ma-2"
            width="890"
            height="auto"
            variant="save"
            v-model="editKeywordsVisible"
            @submit="addKeywords"
            >
            <div class="keyword-edit">
                <s-combobox
                    label="Ключові Слова"
                    optionField="title"
                    class="my-3 keyword-field"
                    :rows="5"
                    :closable="true"
                    :draggable="true"
                    :selectable="false"
                    :keywords="true"
                    v-model="keywordEditValue"
                    :items="keyWords"
                    @keydown.enter.prevent
                />
            </div>
        </s-form>
        <s-form
            title="Телефон"
            cardTextClass="pa-2 ma-2"
            width="484" height="auto"
            variant="add"
            v-model="addPhoneVisible"
            @submit="addPhone"
        >
            <div class="phone-add">
                <div class="d-flex justify-center">
                    <s-phone-field
                        v-model="newPhone"
                        clipboard
                        clearable
                        :rules="newPhoneRules"
                    >
                    </s-phone-field>
                </div>
            </div>
        </s-form>
        <s-form
            title="Електронна Пошта"
            cardTextClass="pa-2 ma-2"
            width="484" height="auto"
            variant="add"
            v-model="addEmailVisible"
            @submit="addEmail"
        >
            <div class="phone-add">
                <s-email-field
                    v-model="newEmail"
                    :additional-rules="emailRules"
                />
            </div>
        </s-form>

        <s-form
            title="Електронна Пошта"
            cardTextClass="pa-2 ma-2"
            width="484" height="auto"
            variant="save"
            v-model="editEmailVisible"
            @submit="editEmail"
        >
            <div class="phone-add">
                <s-email-field
                    v-model="editEmailValue.text"
                    :additional-rules="emailRules"
                />
            </div>
        </s-form>
    </s-form>
</template>

<style lang="scss">
.profile-list {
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
       max-height: calc(600px - 213px);
       overflow: auto; 

        @media (max-width: 767px) {
            max-height: calc(100dvh - 214px);
        }
    }
}
.keyword-edit {
    .carret {
        display: none;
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
   
@media(max-width: 767px) {
    .keyword-field {
        .v-field__input {
            height: calc(100dvh - 155px);
            min-height: calc(100dvh - 155px);
        }
    }
}
</style>