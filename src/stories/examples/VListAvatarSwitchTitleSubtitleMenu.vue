<script setup>
import {ref} from 'vue'
const data = ref([
    {   
        id: 0,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg',
        title: 'Тайтл 1',
        subTitle: 'Сабтайтл 1',
        menuOpen: false
    },
    {   
        id: 1,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg',
        title: 'Тайтл 2',
        subTitle: 'Сабтайтл 2',
        menuOpen: false
    },
    {   
        id: 2,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg',
        title: 'Тайтл 3',
        subTitle: 'Сабтайтл 3',
        menuOpen: false
    },
    {   
        id: 3,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg',
        title: 'Тайтл 4',
        subTitle: 'Сабтайтл 4',
        menuOpen: false
    },
    {   
        id: 4,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg',
        title: 'Тайтл 5',
        subTitle: 'Сабтайтл 5',
        menuOpen: false
    },
    {   
        id: 5,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg',
        title: 'Тайтл 6',
        subTitle: 'Сабтайтл 6',
        menuOpen: false
    },
    {   
        id: 6,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg',
        title: 'Тайтл 7',
        subTitle: 'Сабтайтл 7',
        menuOpen: false
    },
    {   
        id: 7,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg',
        title: 'Тайтл 8',
        subTitle: 'Сабтайтл 8',
        menuOpen: false
    },
    {   
        id: 8,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg',
        title: 'Тайтл 9',
        subTitle: 'Сабтайтл 9',
        menuOpen: false
    },
    {   
        id: 9,
        img: 'https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg',
        title: 'Тайтл 10',
        subTitle: 'Сабтайтл 10',
        menuOpen: false
    }
])

function onOrdersScroll() {
    data.value = data.value.map(item => ({
        ...item,
        menuOpen: false
    }))
}
</script>
<template>
    <v-card class="ma-2 overflow-y-auto" width="300" height="350" @scroll="onOrdersScroll">
        <v-list class="s-list without-selection">
            <v-list-item
                v-for="item in data"
                :key="item.id"
                class="with-hover-menu"
            >
                <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" />
                <v-avatar>
                    <v-img :alt="item.title" :src="item.img" />
                </v-avatar>
                </template>
                <v-list-item-title>{{ item.title }}</v-list-item-title>
                <v-list-item-subtitle>{{ item.subTitle }}</v-list-item-subtitle>
                <template #append>
                    <v-icon :id="`menu-${item.id}`" class="hover-menu-activator" size="24">mdi-dots-vertical</v-icon>
                    <v-menu :activator="`#menu-${item.id}`" location="end" v-model="item.menuOpen">
                        <v-list class="text-uppercase s-list cursor-pointer" max-height="384" width="140">
                        <v-list-item>
                            <template #prepend>
                            <v-icon> mdi-numeric-1-box-outline </v-icon>
                            </template>
                            Тайтл 1
                        </v-list-item>
                        <v-list-item>
                            <template #prepend>
                            <v-icon> mdi-numeric-2-box-outline </v-icon>
                            </template>
                            Тайтл 2
                        </v-list-item>
                        <v-list-item>
                            <template #prepend>
                            <v-icon> mdi-numeric-3-box-outline </v-icon>
                            </template>
                            Тайтл 3
                        </v-list-item>
                        <v-list-item>
                            <template #prepend>
                            <v-icon class="opacity-100" color="error"> mdi-numeric-4-box-outline </v-icon>
                            </template>
                            Тайтл 4
                        </v-list-item>
                        </v-list>
                    </v-menu>
                </template>
            </v-list-item>
        </v-list>
    </v-card>
</template>
<style lang="scss">
.with-hover-menu.v-list-item {
    .hover-menu-activator.v-icon {
        opacity: 0;
    }
    &:hover .hover-menu-activator {
        opacity: .6;
    }
}
</style>
