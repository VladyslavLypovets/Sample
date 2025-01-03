<script setup>

const modelValue = [
  {
    "id": 0,
    "title": "Тест 0",
    "selected": false
  },
  {
    "id": 1,
    "title": "Тест 1",
    "selected": false
  },
  {
    "id": 2,
    "title": "Тест 2",
    "selected": false
  },
  {
    "id": 3,
    "title": "Тест 3",
    "selected": false
  },
  {
    "id": 4,
    "title": "Тестовий чіп з довгим дуже описом 4",
    "selected": false
  },
  {
    "id": 5,
    "title": "Тест 5",
    "selected": false
  },
  {
    "id": 6,
    "title": "Тест 6",
    "selected": false
  },
  {
    "id": 7,
    "title": "Тестовий чіп з довгим дуже описом 7",
    "selected": true
  }
];

</script>

<template>

    <v-container max-width="600">
        <s-chips
            :closable="false"
            :draggable="false"
            filter
            readonly
            size="x-small"
            :modelValue="modelValue"
        />
    </v-container>

</template>