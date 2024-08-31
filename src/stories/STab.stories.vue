<script setup>
import STab from '@/components/STab.vue'
</script>

<template>
  <Stories title="SLON BLUEPRINT/Navigations/STab" :component="STab">
    <Story title="Default">
      <STab icon="mdi-cog">Тестовий таб</STab>
    </Story>
  </Stories>
</template>

<docs lang="md">
import { Canvas } from '@storybook/blocks'

# Імпорт Module Federation компоненту
Необхідно додати remotes у конфігурацію **vite.config.js** для плагіна *vite.plugins.federation*
```js
remotes: {
  shared: env.VITE_REMOTE_SHARED 
},

// env.VITE_REMOTE_SHARED для dev середовища
// http://dev.taxi-beton.ua/shared/components/assets/re.js

// env.VITE_REMOTE_SHARED для prod середовища
// https://dev.taxi-beton.ua/shared/components/assets/re.js
```

Імпортуй компонент
```js
import { defineAsyncComponent } from 'vue'

const STab = defineAsyncComponent(() =>
  import('shared/STab')
)
```

# Документація
Ми можемо додати додаткові пояснення у вигляді тексту

Наприклад можемо додати код:

```html
<v-tabs v-model="tab" align-tabs="center" color="primary">
  <s-tab icon="mdi-cog" :value="1"> Landscape </s-tab>
  <s-tab :value="2">City</s-tab>
  <s-tab :value="3">Abstract</s-tab>
</v-tabs>
```

<Canvas />
</docs>