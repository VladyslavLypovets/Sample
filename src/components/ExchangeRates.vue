<script setup>
import { ref, onMounted, inject, computed } from 'vue'
import { useTheme, useDisplay } from 'vuetify'
const props = defineProps({
    maxWidth: {
        type: String,
        default: '70px'
    }
})
const apiUrl = import.meta.env.VITE_EXCHAGE_RATES_URL
const symbols = {
  EUR: '€',
  USD: '$'
}

const rates = ref()
const notify = inject('notify')

const { mobile } = useDisplay()
const show = ref(false)
const theme = useTheme()
const textColor = computed(() =>
  theme.global.current.value.dark ? 'text-white' : 'text-grey-darken-1'
)

async function fetchRates() {
  try {
    const response = await fetch(apiUrl)
    rates.value = (await response.json())
      ?.map((rate) => ({
        ...rate,
        optimal: (+rate.buy - 0.3).toFixed(1).replace('.', ','),
        buy: (+rate.buy).toFixed(1).replace('.', ','),
        sale: (+rate.sale).toFixed(1).replace('.', ',')
      }))
      .sort((a, b) => (b.ccy === 'USD') - (a.ccy === 'USD'))
  } catch (e) {}
}

function copyToClipboard(rate) {
  const text = `Актуальний курс ${rate.ccy === 'USD' ? 'долара' : 'євро'} – ${rate.optimal} грн/${rate.ccy === 'USD' ? 'дол' : 'євро'}. Розрахунок можна здійснити з водієм безпосередньо на об'єкті.`

  navigator.clipboard.writeText(text).then(() => {
    notify({
      text: 'курс скопійовано до буферу обміну',
      color: 'primary',
      timeout: 1500,
      lowercase: true,
      width: 300
    })
  })
  if (mobile.value) {
    show.value = !show.value
  }
}

onMounted(fetchRates)
</script>

<template>
<<<<<<< HEAD
  <div v-if="rates" id="rates">
    <div
      v-for="rate in rates"
      :key="rate.ccy"
      :class="`${textColor} px-3 py-1 cursor-pointer`"
      @click="copyToClipboard(rate)"
    >
      {{ symbols[rate.ccy] }} {{ rate.optimal }}
=======
    <div v-if="rates" id="rates" :style="`max-width: ${maxWidth}`">
        <div
            v-for="rate in rates"
            :key="rate.ccy"
            :class="`${textColor} px-3 py-1 cursor-pointer`"
            @click="copyToClipboard(rate)"
        >
            {{ symbols[rate.ccy] }} {{ rate.optimal }}
        </div>
        <v-tooltip
            activator="#rates"
            location="bottom"
            open-delay="1000"
            v-model="show"
        >
            <div
                v-for="rate in rates"
                :key="rate.ccy"
                class="text-white py-1"
            >
                {{ symbols[rate.ccy] }}<span class="mx-2">{{ rate.buy }}</span>{{ rate.sale }}
            </div>
        </v-tooltip>
>>>>>>> 0202672 (fixes 1, 2, 3, 6)
    </div>
    <v-tooltip activator="#rates" location="bottom" open-delay="1000" v-model="show">
      <div v-for="rate in rates" :key="rate.ccy" class="text-white py-1">
        {{ symbols[rate.ccy] }}<span class="mx-2">{{ rate.buy }}</span
        >{{ rate.sale }}
      </div>
    </v-tooltip>
  </div>
</template>
