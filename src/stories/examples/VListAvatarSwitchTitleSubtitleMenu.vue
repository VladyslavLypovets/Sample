<script setup>
</script>
<template>
    <v-card class="ma-2" width="300" height="fit-content">
        <v-list class="s-list">
        <v-list-item class="with-hover-menu">
            <template #prepend>
            <v-switch class="ml-2 mr-3" density="compact" />
            <v-avatar>
                <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-lena.jpg" />
            </v-avatar>
            </template>
            <v-list-item-title>Тайтл 1</v-list-item-title>
            <v-list-item-subtitle>Сабтайтл 1</v-list-item-subtitle>
            <template #append>
                <v-icon id="menu-1" class="hover-menu-activator" size="24">mdi-dots-vertical</v-icon>
                <v-menu activator="#menu-1" location="end">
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
        <v-list-item class="with-hover-menu">
            <template #prepend>
            <v-switch class="ml-2 mr-3" density="compact" />
            <v-avatar>
                <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-vika.jpg" />
            </v-avatar>
            </template>
            <v-list-item-title>Тайтл 2</v-list-item-title>
            <v-list-item-subtitle>Сабтайтл 2</v-list-item-subtitle>

            <template #append>
                <v-icon id="menu-2" class="hover-menu-activator" size="24">mdi-dots-vertical</v-icon>
                <v-menu activator="#menu-2" location="end">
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
        <v-list-item class="with-hover-menu">
            <template #prepend>
            <v-switch class="ml-2 mr-3" density="compact" />
            <v-avatar>
                <v-img alt="Lena" src="https://dev.taxi-beton.ua/storybook/avatars/ava-alena.jpg" />
            </v-avatar>
            </template>
            <v-list-item-title>Тайтл 3</v-list-item-title>
            <v-list-item-subtitle>Сабтайтл 3</v-list-item-subtitle>

            <template #append>
                <v-icon id="menu-3" class="hover-menu-activator" size="24">mdi-dots-vertical</v-icon>
                <v-menu activator="#menu-3" location="end">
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
.with-hover-menu {
    .hover-menu-activator {
        opacity: 0;
        transition: all .2s;
    }
    &:hover .hover-menu-activator {
        opacity: .6;
    }
}
</style>
