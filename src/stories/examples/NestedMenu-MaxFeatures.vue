<s-btn id="menu" width="320">Максимальна функціональність</s-btn>

<!-- меню максимальної функціональності, parent activator -->
<v-menu activator="#menu" location="end">
  <v-list class="s-list cursor-pointer">
    <v-list-item title="Текст" append-icon="mdi-chevron-right">
      <template #prepend>
        <v-icon>mdi-format-text</v-icon>
      </template>
      <v-menu activator="parent" open-on-click submenu>
        <v-list class="s-list cursor-pointer">
          <v-list-item title="Тайтл" append-icon="mdi-chevron-right">
            <template #prepend>
              <v-icon>mdi-minus</v-icon>
            </template>
            <v-menu activator="parent" open-on-click submenu>
              <v-list class="s-list cursor-pointer">
                <v-list-item title="Тайтл 1" />
                <v-list-item title="Тайтл 2" />
                <v-list-item title="Тайтл 3" />
              </v-list>
            </v-menu>
          </v-list-item>
          <v-list-item title="Сабтайтл" append-icon="mdi-chevron-right">
            <template #prepend>
              <v-icon>mdi-text-short</v-icon>
            </template>
            <v-menu activator="parent" width="200" open-on-click submenu>
              <v-list class="s-list cursor-pointer">
                <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                  </template>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-list-item>
          <v-list-item title="Контролзи" append-icon="mdi-chevron-right">
            <template #prepend>
              <v-icon>mdi-toggle-switch-off-outline</v-icon>
            </template>
            <v-menu activator="parent" width="160" open-on-click submenu>
              <v-list class="s-list cursor-pointer">
                <v-list-item title="Тайтл 1">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 2">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 3">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                  </template>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-list-item>
    <v-list-item title="Текст та іконки" append-icon="mdi-chevron-right">
      <template #prepend>
        <v-icon>mdi-emoticon-cool-outline</v-icon>
      </template>
      <v-menu activator="parent" open-on-click submenu>
        <v-list class="s-list cursor-pointer">
          <v-list-item title="Тайтл" append-icon="mdi-chevron-right">
            <template #prepend>
              <v-icon>mdi-minus</v-icon>
            </template>
            <v-menu activator="parent" open-on-click submenu>
              <v-list class="s-list cursor-pointer">
                <v-list-item title="Тайтл 1">
                  <template #prepend>
                    <v-icon>mdi-numeric-1-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 2">
                  <template #prepend>
                    <v-icon>mdi-numeric-2-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 3">
                  <template #prepend>
                    <v-icon class="opacity-100" color="error"
                      >mdi-numeric-3-box-outline</v-icon
                    >
                  </template>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-list-item>
          <v-list-item title="Сабтайтл" append-icon="mdi-chevron-right">
            <template #prepend>
              <v-icon>mdi-text-short</v-icon>
            </template>
            <v-menu activator="parent" width="200" open-on-click submenu>
              <v-list class="s-list cursor-pointer">
                <v-list-item title="Тайтл 1" subtitle="Сабтайтл 1">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                    <v-icon>mdi-numeric-1-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 2" subtitle="Сабтайтл 2">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                    <v-icon>mdi-numeric-2-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 3" subtitle="Сабтайтл 3">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                    <v-icon class="opacity-100" color="error"
                      >mdi-numeric-3-box-outline</v-icon
                    >
                  </template>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-list-item>
          <v-list-item title="Контролзи" append-icon="mdi-chevron-right">
            <template #prepend>
              <v-icon>mdi-toggle-switch-off-outline</v-icon>
            </template>
            <v-menu activator="parent" open-on-click submenu>
              <v-list class="s-list cursor-pointer">
                <v-list-item title="Тайтл 1">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                    <v-icon>mdi-numeric-1-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 2">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                    <v-icon>mdi-numeric-2-box-outline</v-icon>
                  </template>
                </v-list-item>
                <v-list-item title="Тайтл 3">
                  <template #prepend>
                    <v-switch class="ml-2 mr-3" density="compact" @click.stop="" />
                    <v-icon class="opacity-100" color="error"
                      >mdi-numeric-3-box-outline</v-icon
                    >
                  </template>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-list-item>
    <v-list-item title="Без вложеності">
      <template #prepend>
        <v-icon>mdi-square</v-icon>
      </template>
    </v-list-item>
  </v-list>
</v-menu>