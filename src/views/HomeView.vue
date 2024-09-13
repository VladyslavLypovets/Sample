<script setup>
import { ref, inject } from 'vue'
// import { VSnackbarQueue } from 'vuetify/labs/VSnackbarQueue'
// import SSnackbar from '@/components/SSnackbar.vue'
// import SSnackbarQueu from '@/components/SSnackbarQueu.vue'
// import MultiLanguage from '@/components/MultiLanguage.vue'

// const snackbar = ref(false)

// const messages = ref([])

// let count = 1
// function sendMessage() {
//   messages.value.push({
//     //text: 'Тестове повідомлення ' + count,
//     //timeout: 1000 * count,
//     ua: "Тестове повідомлення Номер 1 Так Тестове повідомлення Номер 1 Так Тестове повідомлення Номер 1 Так Тестове повідомлення Номер 1 Так", 
//     ru: "Тестовое сообщение",
//     color: 'primary',
//     lovercase: true,
//     timeout: 100000
//   })
//   count++
// }
const notify = inject('notify')
function sendMessage() {
  notify({
    ua: "Тестове повідомлення 1", 
    ru: "Тестовое сообщение 1",
    color: 'primary',
    timeout: 4000,
    width: 600,
    lowercase: true,
  })
}
</script>

<template>
  <v-container class="d-flex flex-column" fluid>
    <v-card width="320">
      <v-card-text>
        <v-btn @click="sendMessage()">Відобразити</v-btn>
      </v-card-text>
    </v-card>

    <!-- <MultiLanguage ua="Тестове повідомлення" ru="Тестовое сообщение" color="primary" />
    <SSnackbarQueu v-model="messages" /> -->

    <!-- <v-snackbar-queue v-model="messages" closable>
      <template #text="{ item }">
        <div>{{ item.text }}</div>
      </template>
      <template #actions="{ item, props: { onClick: closeMessage } }">
        <v-btn-icon icon="mdi-close" @click="closeMessage()" :color="item.color" flat />
      </template>
    </v-snackbar-queue> -->

    <!-- <SSnackbar
        v-model="snackbar"
        text="Тестове повідомлення!!!"
        color="warning"
        :lowercase="true"
      ></SSnackbar> -->

    <!-- <v-snackbar v-model="snackbar" color="primary" multi-line>
      Тестове повідомлення Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis
      placeat suscipit facere ad hic culpa sed eveniet dicta, nam maxime quos iste impedit dolor
      omnis, eaque numquam voluptate corrupti accusantium!
      <template #actions>
        <v-btn-icon icon="mdi-close" @click.stop="snackbar = false" color="primary" flat />
      </template>
    </v-snackbar> -->

    <!-- <v-card class="mx-4" width="400">
      <v-card-title class="ma-0 pa-0">
        <v-list-item>
          <template #prepend>
            <v-icon>mdi-phone</v-icon>
          </template>
          <span class="text-uppercase">Телефонія</span>
          <template #append>
            <v-btn-icon icon="mdi-cog" flat @click.stop="toggle = !toggle" />
          </template>
        </v-list-item>
        <v-divider />
      </v-card-title>
      <template v-if="toggle">
        <v-card-text class="pt-4">
          <v-file-input label="File input"></v-file-input>
          <v-select label="Select"
            :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']"></v-select>
          <v-autocomplete color="primary" label="Autocomplete"
            :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']"></v-autocomplete>
          <v-combobox label="Combobox"
            :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']"></v-combobox>
          <v-text-field label="TextField" clearable></v-text-field>
          <v-textarea label="Textarea"></v-textarea>

          <SlonChip>😍Test</SlonChip>

          <v-chip closable>
            Chip
          </v-chip>
          <v-chip closable>
            Chip
          </v-chip>
          <v-chip closable>
            And
          </v-chip>
          <v-chip closable>
            Dale
          </v-chip>

          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            And
          </v-chip>
          <v-chip>
            Dale
          </v-chip>

          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            And
          </v-chip>
          <v-chip>
            Dale
          </v-chip>

          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            Chip
          </v-chip>
          <v-chip>
            And
          </v-chip>
          <v-chip>
            Dale
          </v-chip>
        </v-card-text>
      </template>
    </v-card> -->
  </v-container>
</template>

<style lang="scss"></style>
