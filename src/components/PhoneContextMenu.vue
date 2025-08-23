<script setup>
import { ref, watch, inject } from 'vue'
import { useDisplay } from 'vuetify'
import SBottomMenu from './SBottomMenu.vue'

const props = defineProps({
  phone: {
    type: String
  },
  stopPropagation: {
    type: Boolean,
    default: false
  }
})

const { mobile } = useDisplay()
const notify = inject('notify')

const PHONE_NUMBER_REGEX = /^\+[1-9]\d{6,14}$/
const toggle = ref(false)
watch(toggle, () => {
  if (!props?.phone) {
    toggle.value = false
  }

  if (!PHONE_NUMBER_REGEX.test(props.phone)) {
    console.error(
      `Value is not a valid phone number of the form +380673334455 (7-15 digits): ${props.phone}`
    )
  }
})

function checkNumber() {
  if (!/^\+?\d{10,15}$/.test(props?.phone)) {
    notify({
      text: 'Некоректний номер телефону',
      color: 'warning',
      timeout: 3000,
      lowercase: true,
      width: 320
    })
    return true
  }

  return false
}

function makeCall() {
  if (checkNumber()) {
    return
  }

  window.location.href = `tel:${props.phone}`
}

function copyToClipboard() {
  if (checkNumber()) {
    return
  }

  navigator.clipboard
    .writeText(props.phone)
    .then(() => {
      notify({
        text: 'Телефон скопійовано до буферу обміну',
        color: 'primary',
        timeout: 3000,
        lowercase: true,
        width: 320
      })
    })
    .catch((error) => {
      console.error('Не вдалося скопіювати текст: ', error)
      notify({
        text: 'Не вдалося скопіювати номер телефону',
        color: 'warning',
        timeout: 3000,
        lowercase: true,
        width: 320
      })
    })
}

function telegramCall() {
  if (checkNumber()) {
    return
  }
  
  window.open(`https://t.me/${props.phone}`, '_blank')
}

function viberCall() {
  if (checkNumber()) {
    return
  }

  window.open(`viber://chat?number=${props.phone}`, '_blank')
}

function whatsAppCall() {
  if (checkNumber()) {
    return
  }

  var phone = props.phone.replace('+', '')
  window.open(`https://api.whatsapp.com/send?phone=${phone}`, '_blank')
}

function googlePhoneNumber() {
  if (checkNumber()) {
    return
  }

  searchPhoneVariations(props.phone.replace('+38', ''))
}

function searchPhoneVariations(phone) {
  // Різні формати для перевірки
  const formats = [
    '(XXX)YYY-ZZ-CC',
    '(XXX) YYY-ZZ-CC',
    '(XXX)YYYZZCC',
    '(XXX) YYYZZCC',
    '(XXX) YYY ZZCC',
    '(XXX) YYY ZZ CC',
    'XXX-YYYZZCC',
    'XXX-YYY-ZZCC',
    'XXX-YYY-ZZ-CC',
    'XXX YYYZZCC',
    'XXX YYY ZZCC',
    'XXX YYY ZZ CC',
    'XXXYYYZZCC',
    '+38XXXYYYZZCC'

  ]

  const digits = phone.replace(/\D/g, '')

  if (digits.length !== 10) {
    console.error('Телефонний номер повинен містити 10 цифр без коду країни.')
    return
  }

  const formattedNumbers = formats.map((format) => {
    return format
      .replace('XXX', digits.slice(0, 3))
      .replace('YYY', digits.slice(3, 6))
      .replace('ZZ', digits.slice(6, 8))
      .replace('CC', digits.slice(8, 10))
  })

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  formattedNumbers.forEach(async (number) => {
    const url = `https://www.google.com/search?q=${encodeURIComponent(number)}`
    window.open(url, '_blank')
    await delay(400)
  })
}

const coordinates = ref([])
function openMenu(e) {
  if (props.stopPropagation) {
    e.stopPropagation()
  }
  coordinates.value.length = 0
  
  let { x, y, height } = e.target.getBoundingClientRect()
  coordinates.value.push(x)
  coordinates.value.push(y + height)

  toggle.value = true
}

function share() {
  if (navigator.share) {
    navigator.share({
      title: props.phone
    })
    .then(() => console.log('Успіх'))
    .catch((err) => console.error(err));
  } else {
    alert('Поділитися неможливо: браузер не підтримує Web Share API');
  }
}
</script>

<template>
  <s-bottom-menu v-if="mobile" v-model="toggle">
    <v-list class="s-list phone-menu">
      <slot name="top-items-mobile" :props="{ phone: phone }"></slot>
      <v-list-item v-if="mobile" @click="makeCall">
        <template v-slot:prepend>
          <v-icon size="32" icon="mdi-phone"></v-icon>
        </template>
        <v-list-item-title> ПОДЗВОНИТИ </v-list-item-title>
      </v-list-item>
      <v-list-item @click="telegramCall">
        <template v-slot:prepend>
          <v-icon class="opacity-100" size="32">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="50"
              height="50"
              viewBox="0,0,256,256"
            >
              <g
                fill="#24a1de"
                fill-rule="nonzero"
                stroke="none"
                stroke-width="1"
                stroke-linecap="butt"
                stroke-linejoin="miter"
                stroke-miterlimit="10"
                stroke-dasharray=""
                stroke-dashoffset="0"
                font-family="none"
                font-weight="none"
                font-size="none"
                text-anchor="none"
                style="mix-blend-mode: normal"
              >
                <g transform="scale(5.12,5.12)">
                  <path
                    d="M25,2c12.703,0 23,10.297 23,23c0,12.703 -10.297,23 -23,23c-12.703,0 -23,-10.297 -23,-23c0,-12.703 10.297,-23 23,-23zM32.934,34.375c0.423,-1.298 2.405,-14.234 2.65,-16.783c0.074,-0.772 -0.17,-1.285 -0.648,-1.514c-0.578,-0.278 -1.434,-0.139 -2.427,0.219c-1.362,0.491 -18.774,7.884 -19.78,8.312c-0.954,0.405 -1.856,0.847 -1.856,1.487c0,0.45 0.267,0.703 1.003,0.966c0.766,0.273 2.695,0.858 3.834,1.172c1.097,0.303 2.346,0.04 3.046,-0.395c0.742,-0.461 9.305,-6.191 9.92,-6.693c0.614,-0.502 1.104,0.141 0.602,0.644c-0.502,0.502 -6.38,6.207 -7.155,6.997c-0.941,0.959 -0.273,1.953 0.358,2.351c0.721,0.454 5.906,3.932 6.687,4.49c0.781,0.558 1.573,0.811 2.298,0.811c0.725,0 1.107,-0.955 1.468,-2.064z"
                  ></path>
                </g>
              </g>
            </svg>
          </v-icon>
        </template>
        <v-list-item-title> ВІДКРИТИ У TELEGRAM </v-list-item-title>
      </v-list-item>
      <v-list-item @click="viberCall">
        <template v-slot:prepend>
          <v-icon class="opacity-100" size="32">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="50"
              height="50"
              viewBox="0,0,256,256"
            >
              <g
                fill="#7360f2"
                fill-rule="nonzero"
                stroke="none"
                stroke-width="1"
                stroke-linecap="butt"
                stroke-linejoin="miter"
                stroke-miterlimit="10"
                stroke-dasharray=""
                stroke-dashoffset="0"
                font-family="none"
                font-weight="none"
                font-size="none"
                text-anchor="none"
                style="mix-blend-mode: normal"
              >
                <g transform="scale(5.12,5.12)">
                  <path
                    d="M44.78125,13.15625c-0.78125,-2.78906 -2.32812,-4.99219 -4.59375,-6.55078c-2.85937,-1.97266 -6.14844,-2.66797 -8.98828,-3.09375c-3.92969,-0.58594 -7.48828,-0.66797 -10.88281,-0.25391c-3.17969,0.39063 -5.57422,1.01172 -7.75781,2.01562c-4.28125,1.96875 -6.85156,5.15234 -7.63672,9.46094c-0.38281,2.09375 -0.64062,3.98438 -0.78906,5.78906c-0.34375,4.17188 -0.03125,7.86328 0.95313,11.28516c0.96094,3.33594 2.63672,5.71875 5.125,7.28516c0.63281,0.39844 1.44531,0.6875 2.23047,0.96484c0.44531,0.15625 0.87891,0.30859 1.23438,0.47656c0.32813,0.15234 0.32813,0.17969 0.32422,0.45313c-0.02734,2.37109 0,7.01953 0,7.01953l0.00781,0.99219h1.78125l0.28906,-0.28125c0.19141,-0.17969 4.60547,-4.44531 6.17969,-6.16406l0.21484,-0.23828c0.26953,-0.3125 0.26953,-0.3125 0.54688,-0.31641c2.125,-0.04297 4.29688,-0.125 6.45313,-0.24219c2.61328,-0.14062 5.64063,-0.39453 8.49219,-1.58203c2.60938,-1.08984 4.51563,-2.82031 5.66016,-5.14062c1.19531,-2.42187 1.90234,-5.04297 2.16797,-8.01562c0.46875,-5.22656 0.13672,-9.76172 -1.01172,-13.86328zM35.38281,33.48047c-0.65625,1.06641 -1.63281,1.80859 -2.78516,2.28906c-0.84375,0.35156 -1.70312,0.27734 -2.53516,-0.07422c-6.96484,-2.94922 -12.42969,-7.59375 -16.03906,-14.27344c-0.74609,-1.375 -1.26172,-2.875 -1.85547,-4.32812c-0.12109,-0.29687 -0.11328,-0.64844 -0.16797,-0.97656c0.05078,-2.34766 1.85156,-3.67187 3.67188,-4.07031c0.69531,-0.15625 1.3125,0.08984 1.82813,0.58594c1.42969,1.35938 2.55859,2.94141 3.41016,4.71484c0.37109,0.77734 0.20313,1.46484 -0.42969,2.04297c-0.13281,0.12109 -0.26953,0.23047 -0.41406,0.33984c-1.44531,1.08594 -1.65625,1.91016 -0.88672,3.54688c1.3125,2.78516 3.49219,4.65625 6.30859,5.81641c0.74219,0.30469 1.44141,0.15234 2.00781,-0.44922c0.07813,-0.07812 0.16406,-0.15625 0.21875,-0.25c1.10938,-1.85156 2.72266,-1.66797 4.21094,-0.61328c0.97656,0.69531 1.92578,1.42969 2.89063,2.13672c1.47266,1.08203 1.46094,2.09766 0.56641,3.5625zM26.14453,15c-0.32812,0 -0.65625,0.02734 -0.98047,0.08203c-0.54687,0.08984 -1.05859,-0.27734 -1.15234,-0.82422c-0.08984,-0.54297 0.27734,-1.05859 0.82422,-1.14844c0.42969,-0.07422 0.87109,-0.10937 1.30859,-0.10937c4.33203,0 7.85547,3.52344 7.85547,7.85547c0,0.44141 -0.03516,0.88281 -0.10937,1.30859c-0.08203,0.48828 -0.50391,0.83594 -0.98437,0.83594c-0.05469,0 -0.10937,-0.00391 -0.16797,-0.01562c-0.54297,-0.08984 -0.91016,-0.60547 -0.82031,-1.14844c0.05469,-0.32031 0.08203,-0.64844 0.08203,-0.98047c0,-3.22656 -2.62891,-5.85547 -5.85547,-5.85547zM31,21c0,0.55078 -0.44922,1 -1,1c-0.55078,0 -1,-0.44922 -1,-1c0,-1.65234 -1.34766,-3 -3,-3c-0.55078,0 -1,-0.44922 -1,-1c0,-0.55078 0.44922,-1 1,-1c2.75781,0 5,2.24219 5,5zM36.71094,23.22266c-0.10547,0.46484 -0.51953,0.77734 -0.97656,0.77734c-0.07422,0 -0.14844,-0.00781 -0.22266,-0.02344c-0.53906,-0.125 -0.875,-0.66016 -0.75391,-1.19922c0.14453,-0.63672 0.21875,-1.29687 0.21875,-1.96094c0,-4.85937 -3.95703,-8.81641 -8.81641,-8.81641c-0.66406,0 -1.32422,0.07422 -1.96094,0.21875c-0.53906,0.125 -1.07422,-0.21484 -1.19531,-0.75391c-0.125,-0.53906 0.21484,-1.07422 0.75391,-1.19531c0.78125,-0.17969 1.58984,-0.26953 2.40234,-0.26953c5.96484,0 10.81641,4.85156 10.81641,10.81641c0,0.8125 -0.08984,1.62109 -0.26562,2.40625z"
                  ></path>
                </g>
              </g>
            </svg>
          </v-icon>
        </template>
        <v-list-item-title> ВІДКРИТИ У VIBER </v-list-item-title>
      </v-list-item>
      <v-list-item @click="whatsAppCall">
        <template v-slot:prepend>
          <v-icon class="opacity-100" size="32">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="50"
              height="50"
              viewBox="0,0,256,256"
            >
              <g
                fill="#25d366"
                fill-rule="nonzero"
                stroke="none"
                stroke-width="1"
                stroke-linecap="butt"
                stroke-linejoin="miter"
                stroke-miterlimit="10"
                stroke-dasharray=""
                stroke-dashoffset="0"
                font-family="none"
                font-weight="none"
                font-size="none"
                text-anchor="none"
                style="mix-blend-mode: normal"
              >
                <g transform="scale(5.12,5.12)">
                  <path
                    d="M25,2c-12.682,0 -23,10.318 -23,23c0,3.96 1.023,7.854 2.963,11.29l-2.926,10.44c-0.096,0.343 -0.003,0.711 0.245,0.966c0.191,0.197 0.451,0.304 0.718,0.304c0.08,0 0.161,-0.01 0.24,-0.029l10.896,-2.699c3.327,1.786 7.074,2.728 10.864,2.728c12.682,0 23,-10.318 23,-23c0,-12.682 -10.318,-23 -23,-23zM36.57,33.116c-0.492,1.362 -2.852,2.605 -3.986,2.772c-1.018,0.149 -2.306,0.213 -3.72,-0.231c-0.857,-0.27 -1.957,-0.628 -3.366,-1.229c-5.923,-2.526 -9.791,-8.415 -10.087,-8.804c-0.295,-0.389 -2.411,-3.161 -2.411,-6.03c0,-2.869 1.525,-4.28 2.067,-4.864c0.542,-0.584 1.181,-0.73 1.575,-0.73c0.394,0 0.787,0.005 1.132,0.021c0.363,0.018 0.85,-0.137 1.329,1.001c0.492,1.168 1.673,4.037 1.819,4.33c0.148,0.292 0.246,0.633 0.05,1.022c-0.196,0.389 -0.294,0.632 -0.59,0.973c-0.296,0.341 -0.62,0.76 -0.886,1.022c-0.296,0.291 -0.603,0.606 -0.259,1.19c0.344,0.584 1.529,2.493 3.285,4.039c2.255,1.986 4.158,2.602 4.748,2.894c0.59,0.292 0.935,0.243 1.279,-0.146c0.344,-0.39 1.476,-1.703 1.869,-2.286c0.393,-0.583 0.787,-0.487 1.329,-0.292c0.542,0.194 3.445,1.604 4.035,1.896c0.59,0.292 0.984,0.438 1.132,0.681c0.148,0.242 0.148,1.41 -0.344,2.771z"
                  ></path>
                </g>
              </g>
            </svg>
          </v-icon>
        </template>
        <v-list-item-title> ВІДКРИТИ У WHATSAPP </v-list-item-title>
      </v-list-item>
      <v-list-item @click="googlePhoneNumber">
        <template v-slot:prepend>
          <v-icon class="opacity-100" size="32">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="48"
              height="48"
              viewBox="0 0 48 48"
            >
              <path
                fill="#FFC107"
                d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
              ></path>
              <path
                fill="#FF3D00"
                d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
              ></path>
              <path
                fill="#4CAF50"
                d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
              ></path>
              <path
                fill="#1976D2"
                d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
              ></path>
            </svg>
          </v-icon>
        </template>
        <v-list-item-title> ШУКАТИ У GOOGLE </v-list-item-title>
      </v-list-item>
      <v-list-item @click="share">
        <template v-slot:prepend>
          <v-icon size="32" icon="mdi-share-variant-outline"></v-icon>
        </template>
        <v-list-item-title> ПОДІЛИТИСЯ НОМЕРОМ </v-list-item-title>
      </v-list-item>
      <v-list-item @click="copyToClipboard">
        <template v-slot:prepend>
          <v-icon size="32" icon="mdi-content-copy"></v-icon>
        </template>
        <v-list-item-title> СКОПІЮВАТИ НОМЕР </v-list-item-title>
      </v-list-item>
      <slot name="bottom-items-mobile" :props="{ phone: phone }"></slot>
    </v-list>
  </s-bottom-menu>
  <v-menu v-else v-model="toggle" :target="coordinates">
    <v-list class="phone-menu s-list" width="260">
      <slot name="top-items" :props="{ phone: phone }"></slot>
      <v-list-item v-if="mobile" @click="makeCall">
        <template v-slot:prepend>
          <v-icon size="32" icon="mdi-phone"></v-icon>
        </template>
        <v-list-item-title> Подзвонити </v-list-item-title>
      </v-list-item>
      <v-list-item @click="telegramCall">
        <template v-slot:prepend>
          <v-icon class="opacity-100" size="32">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="50"
              height="50"
              viewBox="0,0,256,256"
            >
              <g
                fill="#24a1de"
                fill-rule="nonzero"
                stroke="none"
                stroke-width="1"
                stroke-linecap="butt"
                stroke-linejoin="miter"
                stroke-miterlimit="10"
                stroke-dasharray=""
                stroke-dashoffset="0"
                font-family="none"
                font-weight="none"
                font-size="none"
                text-anchor="none"
                style="mix-blend-mode: normal"
              >
                <g transform="scale(5.12,5.12)">
                  <path
                    d="M25,2c12.703,0 23,10.297 23,23c0,12.703 -10.297,23 -23,23c-12.703,0 -23,-10.297 -23,-23c0,-12.703 10.297,-23 23,-23zM32.934,34.375c0.423,-1.298 2.405,-14.234 2.65,-16.783c0.074,-0.772 -0.17,-1.285 -0.648,-1.514c-0.578,-0.278 -1.434,-0.139 -2.427,0.219c-1.362,0.491 -18.774,7.884 -19.78,8.312c-0.954,0.405 -1.856,0.847 -1.856,1.487c0,0.45 0.267,0.703 1.003,0.966c0.766,0.273 2.695,0.858 3.834,1.172c1.097,0.303 2.346,0.04 3.046,-0.395c0.742,-0.461 9.305,-6.191 9.92,-6.693c0.614,-0.502 1.104,0.141 0.602,0.644c-0.502,0.502 -6.38,6.207 -7.155,6.997c-0.941,0.959 -0.273,1.953 0.358,2.351c0.721,0.454 5.906,3.932 6.687,4.49c0.781,0.558 1.573,0.811 2.298,0.811c0.725,0 1.107,-0.955 1.468,-2.064z"
                  ></path>
                </g>
              </g>
            </svg>
          </v-icon>
        </template>
        <v-list-item-title> Відкрити у Telegram </v-list-item-title>
      </v-list-item>
      <v-list-item @click="viberCall">
        <template v-slot:prepend>
          <v-icon class="opacity-100" size="32">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="50"
              height="50"
              viewBox="0,0,256,256"
            >
              <g
                fill="#7360f2"
                fill-rule="nonzero"
                stroke="none"
                stroke-width="1"
                stroke-linecap="butt"
                stroke-linejoin="miter"
                stroke-miterlimit="10"
                stroke-dasharray=""
                stroke-dashoffset="0"
                font-family="none"
                font-weight="none"
                font-size="none"
                text-anchor="none"
                style="mix-blend-mode: normal"
              >
                <g transform="scale(5.12,5.12)">
                  <path
                    d="M44.78125,13.15625c-0.78125,-2.78906 -2.32812,-4.99219 -4.59375,-6.55078c-2.85937,-1.97266 -6.14844,-2.66797 -8.98828,-3.09375c-3.92969,-0.58594 -7.48828,-0.66797 -10.88281,-0.25391c-3.17969,0.39063 -5.57422,1.01172 -7.75781,2.01562c-4.28125,1.96875 -6.85156,5.15234 -7.63672,9.46094c-0.38281,2.09375 -0.64062,3.98438 -0.78906,5.78906c-0.34375,4.17188 -0.03125,7.86328 0.95313,11.28516c0.96094,3.33594 2.63672,5.71875 5.125,7.28516c0.63281,0.39844 1.44531,0.6875 2.23047,0.96484c0.44531,0.15625 0.87891,0.30859 1.23438,0.47656c0.32813,0.15234 0.32813,0.17969 0.32422,0.45313c-0.02734,2.37109 0,7.01953 0,7.01953l0.00781,0.99219h1.78125l0.28906,-0.28125c0.19141,-0.17969 4.60547,-4.44531 6.17969,-6.16406l0.21484,-0.23828c0.26953,-0.3125 0.26953,-0.3125 0.54688,-0.31641c2.125,-0.04297 4.29688,-0.125 6.45313,-0.24219c2.61328,-0.14062 5.64063,-0.39453 8.49219,-1.58203c2.60938,-1.08984 4.51563,-2.82031 5.66016,-5.14062c1.19531,-2.42187 1.90234,-5.04297 2.16797,-8.01562c0.46875,-5.22656 0.13672,-9.76172 -1.01172,-13.86328zM35.38281,33.48047c-0.65625,1.06641 -1.63281,1.80859 -2.78516,2.28906c-0.84375,0.35156 -1.70312,0.27734 -2.53516,-0.07422c-6.96484,-2.94922 -12.42969,-7.59375 -16.03906,-14.27344c-0.74609,-1.375 -1.26172,-2.875 -1.85547,-4.32812c-0.12109,-0.29687 -0.11328,-0.64844 -0.16797,-0.97656c0.05078,-2.34766 1.85156,-3.67187 3.67188,-4.07031c0.69531,-0.15625 1.3125,0.08984 1.82813,0.58594c1.42969,1.35938 2.55859,2.94141 3.41016,4.71484c0.37109,0.77734 0.20313,1.46484 -0.42969,2.04297c-0.13281,0.12109 -0.26953,0.23047 -0.41406,0.33984c-1.44531,1.08594 -1.65625,1.91016 -0.88672,3.54688c1.3125,2.78516 3.49219,4.65625 6.30859,5.81641c0.74219,0.30469 1.44141,0.15234 2.00781,-0.44922c0.07813,-0.07812 0.16406,-0.15625 0.21875,-0.25c1.10938,-1.85156 2.72266,-1.66797 4.21094,-0.61328c0.97656,0.69531 1.92578,1.42969 2.89063,2.13672c1.47266,1.08203 1.46094,2.09766 0.56641,3.5625zM26.14453,15c-0.32812,0 -0.65625,0.02734 -0.98047,0.08203c-0.54687,0.08984 -1.05859,-0.27734 -1.15234,-0.82422c-0.08984,-0.54297 0.27734,-1.05859 0.82422,-1.14844c0.42969,-0.07422 0.87109,-0.10937 1.30859,-0.10937c4.33203,0 7.85547,3.52344 7.85547,7.85547c0,0.44141 -0.03516,0.88281 -0.10937,1.30859c-0.08203,0.48828 -0.50391,0.83594 -0.98437,0.83594c-0.05469,0 -0.10937,-0.00391 -0.16797,-0.01562c-0.54297,-0.08984 -0.91016,-0.60547 -0.82031,-1.14844c0.05469,-0.32031 0.08203,-0.64844 0.08203,-0.98047c0,-3.22656 -2.62891,-5.85547 -5.85547,-5.85547zM31,21c0,0.55078 -0.44922,1 -1,1c-0.55078,0 -1,-0.44922 -1,-1c0,-1.65234 -1.34766,-3 -3,-3c-0.55078,0 -1,-0.44922 -1,-1c0,-0.55078 0.44922,-1 1,-1c2.75781,0 5,2.24219 5,5zM36.71094,23.22266c-0.10547,0.46484 -0.51953,0.77734 -0.97656,0.77734c-0.07422,0 -0.14844,-0.00781 -0.22266,-0.02344c-0.53906,-0.125 -0.875,-0.66016 -0.75391,-1.19922c0.14453,-0.63672 0.21875,-1.29687 0.21875,-1.96094c0,-4.85937 -3.95703,-8.81641 -8.81641,-8.81641c-0.66406,0 -1.32422,0.07422 -1.96094,0.21875c-0.53906,0.125 -1.07422,-0.21484 -1.19531,-0.75391c-0.125,-0.53906 0.21484,-1.07422 0.75391,-1.19531c0.78125,-0.17969 1.58984,-0.26953 2.40234,-0.26953c5.96484,0 10.81641,4.85156 10.81641,10.81641c0,0.8125 -0.08984,1.62109 -0.26562,2.40625z"
                  ></path>
                </g>
              </g>
            </svg>
          </v-icon>
        </template>
        <v-list-item-title> Відкрити у Viber </v-list-item-title>
      </v-list-item>
      <v-list-item @click="whatsAppCall">
        <template v-slot:prepend>
          <v-icon class="opacity-100" size="32">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="50"
              height="50"
              viewBox="0,0,256,256"
            >
              <g
                fill="#25d366"
                fill-rule="nonzero"
                stroke="none"
                stroke-width="1"
                stroke-linecap="butt"
                stroke-linejoin="miter"
                stroke-miterlimit="10"
                stroke-dasharray=""
                stroke-dashoffset="0"
                font-family="none"
                font-weight="none"
                font-size="none"
                text-anchor="none"
                style="mix-blend-mode: normal"
              >
                <g transform="scale(5.12,5.12)">
                  <path
                    d="M25,2c-12.682,0 -23,10.318 -23,23c0,3.96 1.023,7.854 2.963,11.29l-2.926,10.44c-0.096,0.343 -0.003,0.711 0.245,0.966c0.191,0.197 0.451,0.304 0.718,0.304c0.08,0 0.161,-0.01 0.24,-0.029l10.896,-2.699c3.327,1.786 7.074,2.728 10.864,2.728c12.682,0 23,-10.318 23,-23c0,-12.682 -10.318,-23 -23,-23zM36.57,33.116c-0.492,1.362 -2.852,2.605 -3.986,2.772c-1.018,0.149 -2.306,0.213 -3.72,-0.231c-0.857,-0.27 -1.957,-0.628 -3.366,-1.229c-5.923,-2.526 -9.791,-8.415 -10.087,-8.804c-0.295,-0.389 -2.411,-3.161 -2.411,-6.03c0,-2.869 1.525,-4.28 2.067,-4.864c0.542,-0.584 1.181,-0.73 1.575,-0.73c0.394,0 0.787,0.005 1.132,0.021c0.363,0.018 0.85,-0.137 1.329,1.001c0.492,1.168 1.673,4.037 1.819,4.33c0.148,0.292 0.246,0.633 0.05,1.022c-0.196,0.389 -0.294,0.632 -0.59,0.973c-0.296,0.341 -0.62,0.76 -0.886,1.022c-0.296,0.291 -0.603,0.606 -0.259,1.19c0.344,0.584 1.529,2.493 3.285,4.039c2.255,1.986 4.158,2.602 4.748,2.894c0.59,0.292 0.935,0.243 1.279,-0.146c0.344,-0.39 1.476,-1.703 1.869,-2.286c0.393,-0.583 0.787,-0.487 1.329,-0.292c0.542,0.194 3.445,1.604 4.035,1.896c0.59,0.292 0.984,0.438 1.132,0.681c0.148,0.242 0.148,1.41 -0.344,2.771z"
                  ></path>
                </g>
              </g>
            </svg>
          </v-icon>
        </template>
        <v-list-item-title> Відкрити у WhatsApp </v-list-item-title>
      </v-list-item>
      <v-list-item @click="googlePhoneNumber">
        <template v-slot:prepend>
          <v-icon class="opacity-100" size="32">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="48"
              height="48"
              viewBox="0 0 48 48"
            >
              <path
                fill="#FFC107"
                d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
              ></path>
              <path
                fill="#FF3D00"
                d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
              ></path>
              <path
                fill="#4CAF50"
                d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
              ></path>
              <path
                fill="#1976D2"
                d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
              ></path>
            </svg>
          </v-icon>
        </template>
        <v-list-item-title> Шукати у Google </v-list-item-title>
      </v-list-item>
      <v-list-item @click="share">
        <template v-slot:prepend>
          <v-icon size="32" icon="mdi-share-variant-outline"></v-icon>
        </template>
        <v-list-item-title> Поділитися номером </v-list-item-title>
      </v-list-item>
      <v-list-item @click="copyToClipboard">
        <template v-slot:prepend>
          <v-icon size="32" icon="mdi-content-copy"></v-icon>
        </template>
        <v-list-item-title> Скопіювати номер </v-list-item-title>
      </v-list-item>
      <slot name="bottom-items" :props="{ phone: phone }"></slot>
    </v-list>
  </v-menu>
  <slot name="activator" :props="{ onClick: openMenu }" />
</template>

<style lang="scss">
.phone-menu {
  .v-list-item-title {
    text-transform: uppercase;
  }
  @media(max-width: 960px) {
    .v-list-item {
      height: 60px;
    }
  }
}
</style>
