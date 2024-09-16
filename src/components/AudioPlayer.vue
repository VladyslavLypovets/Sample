<script setup>
import { ref, useTemplateRef, nextTick, watch, onUnmounted } from 'vue'
import { useDisplay } from 'vuetify'

defineExpose({
  playAudio
})

let timer
const audioPlayer = useTemplateRef('audio-player')

let file = ref()
let showPlayer = ref(false)
let isPlaying = ref(false)
let isMuted = ref(false)
let duration = ref(0)
let currentTime = ref(0)

let volume = ref(0)
watch(volume, (newVolume) => {
  audioPlayer.value.volume = newVolume
  updateVolume(newVolume)
})

async function playAudio(src) {
  showPlayer.value = true
  isMuted.value = false
  currentTime.value = 0
  duration.value = 0

  await nextTick()
  audioPlayer.value.src = new URL(src)
  file.value = new URL(src)

  audioPlayer.value.volume = loadVolume()
  volume.value = audioPlayer.value.volume

  if (isPlaying.value) {
    pause()
  } else {
    play()
  }

  if (timer) {
    currentTime.value = audioPlayer.value.currentTime
  } else {
    timer = setInterval(() => {
      currentTime.value = parseInt(audioPlayer.value.currentTime)
    }, 500)
  }

  window.addEventListener('keydown', keyboardShortcuts)
}

function loadVolume() {
  let volume = localStorage.getItem('volume')

  return volume ?? 0.5 
}

function updateVolume(volume) {
  localStorage.setItem('volume', volume)
}

function playToggle() {
  if (isPlaying.value) {
    pause()
  } else {
    play()
  }
}

function play() {
  audioPlayer.value.play()
  isPlaying.value = true
}

function pause() {
  audioPlayer.value.pause()
  isPlaying.value = false
}

function download() {
  var link = document.createElement('a')
  link.href = file.value.toString()
  link.download = link.href.substring(link.href.lastIndexOf('/') + 1)
  link.click()
}

function close() {
  pause()
  audioPlayer.value.currentTime = 0
  showPlayer.value = false
  clearTimer()
  window.removeEventListener('keydown', keyboardShortcuts)
}

function volumeToggle() {
  isMuted.value = !isMuted.value
  audioPlayer.value.muted = isMuted.value
}

function onDurationchange() {
  duration.value = parseInt(audioPlayer.value.duration)

  if (audioPlayer.value.readyState === 0) {
    console.error('Не можу завантажити аудіо файл')
  }
}

let animationFrameId
function seek(time) {
  animationFrameId = requestAnimationFrame(() => {
    audioPlayer.value.currentTime = time
    play()
  })
}

function convertTimeHHMMSS(val) {
  const hhmmss = new Date(val * 1000).toISOString().substr(11, 8)
  return hhmmss.indexOf('00:') === 0 ? hhmmss.substr(3) : hhmmss
}

function clearTimer() {
  clearInterval(timer)
  timer = undefined
}

function volumeUp() {
  if (volume.value < 1) {
    volume.value += 0.025
  }
}

function volumeDown() {
  if (volume.value > 0) {
    volume.value -= 0.025
  }
}

function seekForward() {
  if (audioPlayer.value.currentTime + 5 < duration.value) {
    audioPlayer.value.currentTime += 5
  } else {
    audioPlayer.value.currentTime = duration.value
  }

  if (!isPlaying.value) {
    play()
  }
}

function seekBackward() {
  if (audioPlayer.value.currentTime - 5 > 0) {
    audioPlayer.value.currentTime -= 5
  } else {
    audioPlayer.value.currentTime = 0
  }

  if (!isPlaying.value) {
    play()
  }
}

function keyboardShortcuts(e) {
  switch (e.code) {
    case 'Space':
      playToggle()
      break
    case 'Escape':
      close()
      break
    case 'Enter':
      volumeToggle()
      break
    case 'ArrowUp':
      volumeUp()
      break
    case 'ArrowDown':
      volumeDown()
      break
    case 'ControlRight':
      seekForward()
      break
    case 'ControlLeft':
      seekBackward()
      break
  }
}

function onEnded() {
  isPlaying.value = false
}

onUnmounted(() => {
  clearTimer()
})

const { mobile } = useDisplay()
</script>

<template>
  <v-bottom-sheet id="audio-player" v-model="showPlayer" inset persistent>
    <v-sheet :height="mobile ? 'auto' : 64">
      <div v-if="mobile">
        <div class="pa-4 d-flex align-center">
          <v-btn-icon
            :icon="isMuted ? 'mdi-volume-off' : 'mdi-volume-high'"
            @click.stop="volumeToggle"
            flat
          />
          <v-slider
            class="pl-1 pr-3"
            v-model="volume"
            width="100%"
            :max="1"
            :min="0"
            :step="0.025"
            :disabled="isMuted"
            hide-details
          />
        </div>
        <div class="pt-4 px-4">
          <v-slider
            rounded="0"
            track-size="36"
            thumb-size="0"
            tick-size="0"
            :model-value="currentTime"
            :max="duration"
            @update:modelValue="seek"
            tile
          />
          <div
            class="text-center mt-n13 position-relative"
            style="z-index: 1; pointer-events: none"
          >
            {{ convertTimeHHMMSS(currentTime) }}
          </div>
        </div>
        <v-divider class="mt-6" />
        <div class="d-flex">
          <v-btn height="60" width="33.3%" rounded="0" flat
            ><v-icon size="48" @click="playToggle">{{
              isPlaying ? 'mdi-pause' : 'mdi-play'
            }}</v-icon></v-btn
          >
          <v-divider vertical />
          <v-btn height="60" width="33.3%" rounded="0" flat
            ><v-icon size="48" @click.stop="download">mdi-download</v-icon></v-btn
          >
          <v-divider vertical />
          <v-btn height="60" width="33.3%" rounded="0" flat
            ><v-icon size="48" @click.stop="close">mdi-close</v-icon></v-btn
          >
        </div>
      </div>
      <div v-else class="d-flex justify-space-between align-center pa-2">
        <v-btn-icon :icon="isPlaying ? 'mdi-pause' : 'mdi-play'" @click="playToggle" flat />
        <v-slider
          rounded="0"
          track-size="36"
          thumb-size="0"
          tick-size="0"
          :model-value="currentTime"
          :label="convertTimeHHMMSS(currentTime)"
          :max="duration"
          @update:modelValue="seek"
          tile
          hide-details
        />
        <v-btn-icon icon="mdi-download" @click.stop="download" flat />
        <v-divider class="mx-2" vertical />
        <div class="d-flex align-center">
          <v-btn-icon
            :icon="isMuted ? 'mdi-volume-off' : 'mdi-volume-high'"
            @click.stop="volumeToggle"
            flat
          />
          <v-slider
            class="pl-1 pr-3"
            v-model="volume"
            min-width="160"
            :max="1"
            :min="0"
            :step="0.025"
            :disabled="isMuted"
            hide-details
          />
        </div>
        <v-divider class="mx-2" vertical />
        <v-btn-icon icon="mdi-close" @click.stop="close" flat />
      </div>
    </v-sheet>

    <audio
      ref="audio-player"
      preload="auto"
      style="display: none"
      @durationchange="onDurationchange"
      @ended="onEnded"
    ></audio>
  </v-bottom-sheet>
</template>

<style lang="scss">
#audio-player {
  .volume-slider {
    i {
      font-size: 48px;
    }
  }
}
</style>
