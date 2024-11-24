<template>

    <s-btn id="parent-menu" width="200">Дворівневе меню</s-btn>

    <!-- батьківське меню -->
    <v-menu activator="#parent-menu" location="end">

    <v-list class="text-uppercase s-list" max-height="384" width="200">
        <v-list-item id="sub-menu-1">
        <template #prepend>
            <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
        </template>
        Тайтл 1
        <template #append>
            <v-icon size="24">mdi-chevron-right</v-icon>
        </template>
        </v-list-item>
        <v-list-item id="sub-menu-2">
        <template #prepend>
            <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
        </template>
        Тайтл 2
        <template #append>
            <v-icon size="24">mdi-chevron-right</v-icon>
        </template>
        </v-list-item>
        <v-list-item id="sub-menu-3">
        <template #prepend>
            <v-icon size="32">mdi-numeric-3-box-outline</v-icon>
        </template>
        Тайтл 3
        <template #append>
            <v-icon size="24">mdi-chevron-right</v-icon>
        </template>
        </v-list-item>
        <v-list-item id="sub-menu-4">
        <template #prepend>
            <v-icon size="32">mdi-numeric-4-box-outline</v-icon>
        </template>
        Тайтл 4
        </v-list-item>
        <v-list-item id="sub-menu-5">
        <template #prepend>
            <v-icon class="opacity-100" color="warning" size="32">mdi-numeric-5-box-outline</v-icon>
        </template>
        Тайтл 5
        </v-list-item>          
    </v-list>

        <!-- підменю 1 -->
        <v-menu activator="#sub-menu-1" open-on-click submenu>
        <v-list class="s-list text-uppercase" max-height="384" width="200">
            <v-list-item>
            <template #prepend>
                <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
            </template>
            Тайтл 1.1
            </v-list-item>
            <v-list-item>
            <template #prepend>
                <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
            </template>
            Тайтл 1.2
            </v-list-item>
            <v-list-item>
            <template #prepend>
                <v-icon size="32" class="opacity-100" color="error"> mdi-numeric-3-box-outline </v-icon>
            </template>
            Тайтл 1.3
            </v-list-item>
            <v-list-item>
            <template #prepend>
                <v-icon size="32" class="opacity-100" color="lime-darken-2"> mdi-numeric-4-box-outline </v-icon>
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
                <v-icon size="32"> mdi-numeric-1-box-outline </v-icon>
            </template>
            Тайтл 2.1
            </v-list-item>
            <v-list-item>
            <template #prepend>
                <v-icon size="32"> mdi-numeric-2-box-outline </v-icon>
            </template>
            Тайтл 2.2
            </v-list-item>
            <v-list-item>
            <template #prepend>
                <v-icon size="32" class="opacity-100" color="purple"> mdi-numeric-3-box-outline </v-icon>
            </template>
            Тайтл 2.3
            </v-list-item>
            <v-list-item>
            <template #prepend>
                <v-icon size="32" class="opacity-100" color="pink"> mdi-numeric-4-box-outline </v-icon>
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
                <v-icon size="32">mdi-numeric-1-box-outline</v-icon>
            </template>
            Тайтл 3.1
            </v-list-item>
            <v-list-item>
            <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                <v-icon size="32">mdi-numeric-2-box-outline</v-icon>
            </template>
            Тайтл 3.2
            </v-list-item>
            <v-list-item>
            <template #prepend>
                <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                <v-icon class="opacity-100" size="32" color="error">mdi-numeric-3-box-outline</v-icon>
            </template>
            Тайтл 3.3
            </v-list-item>
        </v-list>
        </v-menu>

    </v-menu>

</template>
