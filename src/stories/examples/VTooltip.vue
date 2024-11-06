<template>
  <s-btn id="regular" prepend-icon="mdi-cursor-default-outline">
    З звичайним текстом
    <v-tooltip activator="#regular" location="end">Підказка звичайний текст</v-tooltip>
  </s-btn>

  <s-btn id="html" prepend-icon="mdi-code-block-tags">
    З HTML розміткою
    <v-tooltip activator="#html" location="end">
      <div class="pa-2">
        Підказка з <strong>html розміткою</strong>
        <ul class="pl-4">
          <li>щось з емодзі 🐘😃💁</li>
          <li><strong>щось акцентоване</strong></li>
          <li><em>щось акцентоване</em></li>
          <li><strike>щось закреслено</strike></li>
          <li><span class="text-red">щось</span> <span class="text-green">кольорове</span></li>
        </ul>
      </div>
    </v-tooltip>
  </s-btn>

  <s-btn id="speed" prepend-icon="mdi-flash-outline">
    Швидка підказка
    <v-tooltip activator="#speed" location="end" open-delay="0">Підказка без затримки</v-tooltip>
  </s-btn>
</template>
