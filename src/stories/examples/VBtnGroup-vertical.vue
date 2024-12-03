<!-- вертикальна група кнопок (ширина регулюється у контейнері) -->
<!-- дод.класи для рамок: border-t, border-b, border-s, border-e -->
<v-container width="100">

    <v-tooltip location="end">
        <template #activator="{ props }">
        <v-btn variant="text" block v-bind="props" icon="mdi-numeric-1-circle-outline"></v-btn>
        </template>
        <span>Підказка 1</span>
    </v-tooltip>

    <v-divider />

    <v-tooltip location="end">
        <template #activator="{ props }">
        <v-btn variant="text" block v-bind="props" icon="mdi-numeric-2-circle-outline"></v-btn>
        </template>
        <span>Підказка 2</span>
    </v-tooltip>

    <v-divider />

    <v-tooltip location="end">
        <template #activator="{ props }">
        <v-btn variant="text" block v-bind="props" icon="mdi-numeric-3-circle-outline"></v-btn>
        </template>
        <span>Підказка 3</span>
    </v-tooltip>

    <v-divider />

    <v-tooltip location="end">
        <template #activator="{ props }">
        <v-btn variant="text" block v-bind="props" icon="mdi-numeric-4-circle-outline"></v-btn>
        </template>
        <span>Підказка 4</span>
    </v-tooltip>

    <v-divider />

    <v-tooltip location="end">
        <template #activator="{ props }">
        <v-btn variant="text" block v-bind="props" icon="mdi-numeric-5-circle-outline"></v-btn>
        </template>
        <span>Підказка 5</span>
    </v-tooltip>

</v-container>