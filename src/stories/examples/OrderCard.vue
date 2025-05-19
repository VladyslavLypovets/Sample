<script setup>

import {inject} from 'vue'

const notify = inject('notify')
const copyMessage = 'Текст успішно скопійовано'
const orderTime = `🕒 20.04.2025 НД 09:00`
const timeComment = `🤪 можуть замовити ⚔️ у різних постачальників!`
const orderText = 
`с. РУСАКИ (іванківський)
37м³ B25P4F200W6М10.15(M350) 
3осн зКОВ по 3753,13/3731,5 бн
лоток 6м 200грн (4шт) вкл в м3 бн
+380966275608 прб Андріан Савицький ІскКиївщина ПромБуд
+380961444444 слон Симоненко Саша Аудитор
ПРИВАТНА БТФ ВАНТАЖБУД 1234567890
#7286 #7288 #7297 оплачено повністю
https://google.com/maps?q=50.412889, 30.644694`
const orderConstructionAndInterval = `🏗️ стовпчастий фундамент, ℹ️ інт. 30хв`
const orderComment = `вантажитись на ковальській
тест переноса строки`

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

function copyToClipboard(text, message) {
    navigator.clipboard.writeText(text).then(() => {
        notify({
            text: message,
            color: 'primary',
            timeout: 1500,
            lowercase: true,
            width: 260
        })
        })
}

</script>


<template>

    <v-card class="order-card order-status-pending">
        <div class="order-header">
            <v-avatar class="mr-2" size="18">
                <v-img
                    src="https://randomuser.me/api/portraits/men/78.jpg"
                    alt="John Leider"
                    class="rounded-pill"
                ></v-img>
            </v-avatar>
            <span class="text-caption mr-1 text-medium-emphasis">
                щойно
            </span>
            <div class="stickers-list">
                <v-icon
                    icon="mdi-numeric-1-circle-outline"
                    size="18"
                    color="warning"
                />
                <v-icon
                    icon="mdi-numeric-2-circle-outline"
                    size="18"
                    color="primary"
                />
                <v-icon
                    icon="mdi-numeric-3-circle-outline"
                    size="18"
                    color="success"
                />
                <v-icon
                    icon="mdi-numeric-4-circle-outline"
                    size="18"
                    class="opacity-60"
                />
            </div>
            <span class="font-italic text-caption ml-3 text-medium-emphasis">
                інтервал, коментар, форма оплати
            </span>
        </div>
        <div class="menu">
            <s-btn id="parent-menu" icon="mdi-dots-vertical"></s-btn>
            <v-menu activator="#parent-menu" location="end">
                <v-list class="text-uppercase s-list" max-height="384" width="200">
                    <v-list-item id="sub-menu-1">
                    <template #prepend>
                        <v-icon>mdi-numeric-1-box-outline</v-icon>
                    </template>
                    Тайтл 1
                    <template #append>
                        <v-icon size="24">mdi-chevron-right</v-icon>
                    </template>
                    </v-list-item>
                    <v-list-item id="sub-menu-2">
                    <template #prepend>
                        <v-icon>mdi-numeric-2-box-outline</v-icon>
                    </template>
                    Тайтл 2
                    <template #append>
                        <v-icon size="24">mdi-chevron-right</v-icon>
                    </template>
                    </v-list-item>
                    <v-list-item id="sub-menu-3">
                    <template #prepend>
                        <v-icon>mdi-numeric-3-box-outline</v-icon>
                    </template>
                    Тайтл 3
                    <template #append>
                        <v-icon size="24">mdi-chevron-right</v-icon>
                    </template>
                    </v-list-item>
                    <v-list-item id="sub-menu-4">
                    <template #prepend>
                        <v-icon>mdi-numeric-4-box-outline</v-icon>
                    </template>
                    Тайтл 4
                    </v-list-item>
                    <v-list-item id="sub-menu-5">
                    <template #prepend>
                        <v-icon class="opacity-100" color="warning">mdi-numeric-5-box-outline</v-icon>
                    </template>
                    Тайтл 5
                    </v-list-item>
                    <v-list-item @click="share({text: orderText})">
                        <template v-slot:prepend>
                        <v-icon size="32" icon="mdi-share-variant-outline"></v-icon>
                        </template>
                        <v-list-item-title> ПОШИРИТИ </v-list-item-title>
                    </v-list-item>
                    <v-list-item @click="copyToClipboard(orderText, copyMessage)">
                        <template #prepend>
                        <v-icon>mdi-content-copy</v-icon>
                        </template>
                        Скопіювати
                    </v-list-item>        
                </v-list>

                    <!-- підменю 1 -->
                    <v-menu activator="#sub-menu-1" open-on-click submenu>
                    <v-list class="s-list text-uppercase" max-height="384" width="200">
                        <v-list-item>
                        <template #prepend>
                            <v-icon> mdi-numeric-1-box-outline </v-icon>
                        </template>
                        Тайтл 1.1
                        </v-list-item>
                        <v-list-item>
                        <template #prepend>
                            <v-icon> mdi-numeric-2-box-outline </v-icon>
                        </template>
                        Тайтл 1.2
                        </v-list-item>
                        <v-list-item>
                        <template #prepend>
                            <v-icon class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
                        </template>
                        Тайтл 1.3
                        </v-list-item>
                        <v-list-item>
                        <template #prepend>
                            <v-icon class="opacity-100" color="lime-darken-2"> mdi-numeric-4-box-outline </v-icon>
                        </template>
                        Тайтл 1.4
                        </v-list-item>
                    </v-list>
                    </v-menu>

                    <!-- підменю 2 -->
                    <v-menu activator="#sub-menu-2" open-on-click submenu>
                    <v-list class="s-list text-uppercase" max-height="384" width="200">
                        <v-list-item>
                        <template #prepend>
                            <v-icon> mdi-numeric-1-box-outline </v-icon>
                        </template>
                        Тайтл 2.1
                        </v-list-item>
                        <v-list-item>
                        <template #prepend>
                            <v-icon> mdi-numeric-2-box-outline </v-icon>
                        </template>
                        Тайтл 2.2
                        </v-list-item>
                        <v-list-item>
                        <template #prepend>
                            <v-icon class="opacity-100" color="purple"> mdi-numeric-3-box-outline </v-icon>
                        </template>
                        Тайтл 2.3
                        </v-list-item>
                        <v-list-item>
                        <template #prepend>
                            <v-icon class="opacity-100" color="pink"> mdi-numeric-4-box-outline </v-icon>
                        </template>
                        Тайтл 2.4
                        </v-list-item>
                    </v-list>
                    </v-menu>

                    <!-- підменю 3 -->
                    <v-menu activator="#sub-menu-3" open-on-click submenu>
                    <v-list class="text-uppercase s-list" max-height="384" width="200">
                        <v-list-item>
                        <template #prepend>
                            <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                            <v-icon>mdi-numeric-1-box-outline</v-icon>
                        </template>
                        Тайтл 3.1
                        </v-list-item>
                        <v-list-item>
                        <template #prepend>
                            <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                            <v-icon>mdi-numeric-2-box-outline</v-icon>
                        </template>
                        Тайтл 3.2
                        </v-list-item>
                        <v-list-item>
                        <template #prepend>
                            <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                            <v-icon class="opacity-100" color="error">mdi-numeric-3-box-outline</v-icon>
                        </template>
                        Тайтл 3.3
                        </v-list-item>
                    </v-list>
                    </v-menu>
                </v-menu>
        </div>
        <div class="text-body-2 text-high-emphasis text-pre-wrap">
            <div>{{ orderTime }}</div>
            <div>{{ timeComment }}</div>
            <div class="mb-1"></div>
            <div>{{ orderText }}</div>
            <div class="mb-1"></div>
            <div>{{ orderConstructionAndInterval }}</div>
            <div class="font-italic opacity-80">{{ orderComment }}</div>
        </div>
    </v-card>

</template>

<style lang="scss">

.order-card {
  display: flex !important;
  flex-direction: column !important;
  align-items: flex-start !important;
  padding: 8px 50px 16px 8px !important;
  position: relative !important;
  margin-bottom: 16px !important;
  border-left-width: 11px !important;
  border-left-style: solid !important;

  &.order-status {
    &-pending {
      border-left-color: rgb(var(--v-theme-primary));
    }
  }

  .menu {
    position: absolute;
    top: 0;
    right: 0;
  }
}

.order-header {
    display: flex;
    align-items: center;
    margin-bottom: 10px;

}

</style>