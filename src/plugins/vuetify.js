// Styles
import '@fontsource/roboto-condensed'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import '@/styles/vuetify/index.scss'

// Composables
import { createVuetify } from 'vuetify'

// Components
import { VBtn } from 'vuetify/components/VBtn'
import { ru, uk } from 'vuetify/locale'

const slonBlueprint = {
  aliases: {
    VBtnIcon: VBtn,
    SBtn: VBtn,
    FBtn: VBtn,
  },
  defaults: {

    global: {
      rounded: 'md'
    },

    VAvatar: {
      rounded: 'circle'
    },

    VBanner: {
      color: 'primary'
    },

    VCard: {
      rounded: 0
    },

    VCardTitle: {
      style: 'user-select: none;'
    },

    VCheckbox: {
      color: 'success'
    },

    VSlider: {
      color: 'primary'
    },

    VTabs: {
      color: 'primary',
      sliderColor: 'primary',
      mobileBreakpoint: 'md',
    },

    VTab: {
      VIcon: {
        size: 32
      },
      variant: 'text',
    },

    VAutocomplete: {
      VLabel: {
        class: 'text-uppercase'
      },
      VIcon: {
        size: 24
      },
      variant: 'underlined',
      active: true
    },

    VCombobox: {
      VLabel: {
        class: 'text-uppercase'
      },
      VIcon: {
        size: 24
      },
      variant: 'underlined',
      active: true
    },

    VSelect: {
      VTextField: {
        VLabel: {
          class: 'text-uppercase'
        },
        VIcon: {
          size: 24
        },
      },
      variant: 'underlined',
      clearIcon: 'mdi-close',
      active: true
    },

    VTextarea: {
      VIcon: {
        size: 24
      },
      VLabel: {
        class: 'text-uppercase'
      },
      variant: 'underlined',
      clearIcon: 'mdi-close',
      active: true
    },

    VTextField: {
      VIcon: {
        size: 24
      },
      VLabel: {
        class: 'text-uppercase'
      },
      variant: 'underlined',
      clearIcon: 'mdi-close',
      active: true,
    },

    VFileInput: {
      VLabel: {
        class: 'text-uppercase'
      },
      VIcon: {
        size: 24
      },
      variant: 'underlined',
      active: true
    },

    VList: {
      class: 'pa-0',
      style: 'user-select: none;',
      slim: true,
      rounded: 0,
      activatable: true,
      VIcon: { size: 32 }, // основний розмір іконок у VList
    },
      VCheckbox: {
      VIcon: { size: undefined }, // скидання розміру у списку
    },
      VRadio: {
      VIcon: { size: undefined }, // скидання розміру у списку
    },
      VListGroup: {
        VIcon: { size: 24 }, // іконки у VListGroup
    },

    VToolbar: {
      VBtn: {
        color: null
      }
    },

    VTooltip: {
      openDelay: 3000,
      location: 'top',
    },

    VBtnIcon: {
      icon: 'icon',
      rounded: 0,
      VIcon: {
        size: 48
      }
    },

    VBtn: {
      rounded: 0
    },

    VBtnGroup: {
      rounded: 0
    },

    VBtnToggle: {
      rounded: 0,
      color: 'success',
      variant: 'text',
      VIcon: {
        size: 32
      }
    },

    SBtn: {
      class: "s-btn",
      variant: 'text',
      rounded: 0,
      height: 48,
      VIcon: {
        size: 32
      },
      style: {
        fontSize: '16px',
      },
    },

    FBtn: {
      class: "f-btn",
      variant: 'tonal',
      rounded: 0,
      height: 48,
      VIcon: {
        size: 32
      },
      style: {
        fontSize: '16px',
      },
    },

    VChip: {
      class: 'text-lowercase',
      closeIcon: 'mdi-close',
      label: true,
    },

    VRating: {
      activeColor: 'secondary',
      color: 'grey-darken-1',
      density: 'comfortable',
      clearable: true,
      hover: true,
      VIcon: {
        class: ''
      }
    },

    VCheckbox: {
      color: 'success',
      density: 'comfortable',
      hideDetails: true,
      VIcon: {
        size: 24
        // class: ''
      }
    },

    VSwitch: {
      color: 'success',
      density: 'comfortable',
      hideDetails: true
    },

    VRadio: {
      color: 'success',
      density: 'comfortable',
      hideDetails: true,
      VIcon: {
        size: 24
        // class: ''
      }
    },

    VRadioGroup: {
      color: 'success',
      density: 'comfortable',
      hideDetails: true
    },

    VSnackbar: {
      rounded: 0,
      timeout: 4000
    },

    VFab: {
      color: 'primary',
      size: 'large',
      appear: true,
      VIcon: {
        size: 32
      }
    },

    VSpeedDial: {
      transition: 'slide-y-reverse-transition',
      scrollStrategy: 'close',
      VBtn: {
        width: 56,
        height: 56,
        rounded: 'circle',
      },
      VIcon: {
        size: 32
      }
    },

    VNumberInput: {
      VBtn: {
        width: 16,
        VIcon: {
          size: 12
        }
      }
    }
  }
}

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  blueprint: slonBlueprint,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#669cc1',
          secondary: '#ffa800',
          accent: '#fb8c00',
          success: '#7cb342',
          info: '#669cc1',
          warning: '#fb8c00',
          error: '#ff6633',
          selected: '#ff5592',
        }
      },
      dark: {
        dark: true,
        colors: {
          primary: '#669cc1',
          secondary: '#ffa800',
          accent: '#fb8c00',
          success: '#7cb342',
          info: '#669cc1',
          warning: '#fb8c00',
          error: '#ff6633',
          selected: '#ff5592',
        }
      }
    }
  },
  display: {
    mobileBreakpoint: 'md'
  },
  locale: {
    locale: 'uk',
    messages: { ru, uk }
  }
})
