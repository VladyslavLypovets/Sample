<template>
  
  // З звичайним текстом
  <s-btn id="regular" prepend-icon="mdi-cursor-default-outline">
    З звичайним текстом
    <v-tooltip activator="#regular">Підказка звичайний текст</v-tooltip>
  </s-btn>

  // З HTML розміткою
  <s-btn id="html" prepend-icon="mdi-code-block-tags">
    З HTML розміткою
    <v-tooltip activator="#html" location="top">
      <div class="pa-2">
        Підказка з <strong>html розміткою</strong>
        <ul class="pl-4">
          <li>щось з емодзі 🐘😃💁</li>
          <li><strong>щось жирне</strong></li>
          <li><em>щось нахилено</em></li>
          <li><strike>щось закреслено</strike></li>
          <li><span class="text-red">щось</span> <span class="text-green">кольорове</span></li>
        </ul>
      </div>
    </v-tooltip>
  </s-btn>

  // Швидка підказка (open-delay="0")
  <s-btn id="speed" prepend-icon="mdi-flash-outline">
    Швидка підказка
    <v-tooltip activator="#speed" open-delay="0">Підказка без затримки</v-tooltip>
  </s-btn>

</template>
