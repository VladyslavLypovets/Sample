<script setup>
import { ref, inject } from 'vue'

let playAudio = inject('playAudio')
function play() {
  playAudio('https://files.ceenaija.com/wp-content/uploads/music/2022/07/Bobby_McFerrin_-_Dont_Worry_Be_Happy_CeeNaija.com_.mp3')
}
</script>

<template>
  <!-- Певний код -->
   <v-btn @click="play">Грати</v-btn>
</template>