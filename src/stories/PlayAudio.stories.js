import AudioPlayer from "@/components/AudioPlayer.vue"
import AudioPlayerExample from './examples/AudioPlayer.vue?raw'
import { VBtn } from 'vuetify/lib/components/index.mjs'
import { ref, useTemplateRef } from 'vue'

export default {
  title: 'SLON/SERVICES/PlayAudio',
  component: AudioPlayer,
  subcomponents: { VBtn }
}

export const Desktop = {
  render: (args) => ({
    components: { AudioPlayer, VBtn },
    setup() {
      const audioPlayer = useTemplateRef('audio-player')

      function play() {
        audioPlayer.value.playAudio(args.url)
      }

      return { play }
    },
    template: `
        <s-btn2 @click="play" prepend-icon="mdi-play" width="160">Грати</s-btn2>
        <AudioPlayer ref="audio-player" />
      `
  }),
  name: 'Desktop',
  args: {
    url: 'https://files.ceenaija.com/wp-content/uploads/music/2022/07/Bobby_McFerrin_-_Dont_Worry_Be_Happy_CeeNaija.com_.mp3',
    
  },
  parameters: {
    docs: { source: { code: AudioPlayerExample, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const DefaultMobile = {
  ...Desktop,
  name: 'Mobile',
  parameters: {
    viewport: { defaultViewport: 'mobile1' }
  }
}