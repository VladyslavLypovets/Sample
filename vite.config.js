// Plugins
import Vue from '@vitejs/plugin-vue'
import Vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
import federation from '@originjs/vite-plugin-federation'
import topLevelAwait from 'vite-plugin-top-level-await'

// Utilities
import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/shared/components',
  plugins: [
    Vue({
      template: { transformAssetUrls }
    }),
    Vuetify({
      autoImport: {
        labs: true
      },
      styles: {
        configFile: 'node_modules/@slonbeton/slon-ui-blueprint-styles/src/styles/settings.scss'
      }
    }),
    !process.env.STORYBOOKBUILD &&
      federation({
        name: 'shared',
        filename: 're.js',
        exposes: {
          './SharedView': './src/views/SharedView.vue',

          './AudioPlayer': './src/components/AudioPlayer.vue',
          './CallsHistoryWidget': './src/components/CallsHistoryWidget.vue',
          './ConfirmDialog': './src/components/ConfirmDialog.vue',
          './ExchangeRates': './src/components/ExchangeRates.vue',
          './LanguageSwitch': './src/components/LanguageSwitch.vue',
          './PhoneContextMenu': './src/components/PhoneContextMenu.vue',
          './TextParser': './src/components/TextParser.vue',
          './SBottomMenu': './src/components/SBottomMenu.vue',
          './SBtnList': './src/components/SBtnList.vue',
          './SChips': './src/components/SChips.vue',
          './SCombobox': './src/components/SCombobox.vue',
          './SDateField': './src/components/SDateField.vue',
          './SDatePicker': './src/components/SDatePicker.vue',
          './SEmailField': './src/components/SEmailField.vue',
          './SLeadNameField': './src/components/SLeadNameField.vue',
          './SForm': './src/components/SForm.vue',
          './SGeolocationField': './src/components/SGeolocationField.vue',
          './SlonLogo': './src/components/SlonLogo.vue',
          './SNumberInput': './src/components/SNumberInput.vue',
          './SNumericField': './src/components/SNumericField.vue',
          './SPasswordField': './src/components/SPasswordField.vue',
          './SPhoneField': './src/components/SPhoneField.vue',
          './SPhoneToolbox': './src/components/SPhoneToolbox.vue',
          './SSearchField': './src/components/SSearchField.vue',
          './SSiteField': './src/components/SSiteField.vue',
          './SSnackbarQueue': './src/components/SSnackbarQueue.vue',
          './STimeField': './src/components/STimeField.vue',
          './STimePicker': './src/components/STimePicker.vue',
          './UaCompanyNameField': './src/components/UaCompanyNameField.vue',
          './Weather': './src/components/Weather.vue',
          './WeatherCharts': './src/components/WeatherCharts.vue',
          './WeatherContent': './src/components/WeatherContent.vue',
          './AbsoluteBtn': './src/components/AbsoluteBtn.vue',
          './SBuildingField': './src/components/SBuildingField.vue',

          // Composables
          './useAvailableHeight': './src/composables/useAvailableHeight.js',
          './useVirtualKeyboard': './src/composables/useVirtualKeyboard.js',

          // Utils
          './emojis': './src/utils/emojis.js',
          './highlightHtml': './src/utils/highlightHtml.js',
          './keywordChecker': './src/utils/keywordChecker.js',
          './time': './src/utils/time.js',
          './cleanText': './src/utils/cleanText.js',
          './phones': './src/utils/phones.js',
          './date': './src/utils/date.js',
          './phoneFormat': './src/utils/phoneFormat.js',
          './address': './src/utils/address',
          './genUniqueFieldName': './src/utils/genUniqueFieldName.js',

          // Directives
          './scrollOnFocus': './src/directives/scrollOnFocus'
        },
        shared: ['vue', 'vuetify', '@vueuse/core', 'vue3-apexcharts']
      }),
    !process.env.STORYBOOKBUILD &&
      topLevelAwait({
        promiseExportName: '__tla',
        promiseImportName: (i) => `__tla_${i}`
      })
  ],
  define: { 'process.env': {} },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    server: {
      deps: {
        inline: ['vuetify']
      }
    }
  },
  optimizeDeps: {
    include: ['vue', 'vuetify', 'sass-embedded']
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler'
      },
      sass: {
        api: 'modern-compiler'
      }
    }
  },
  build: {
    modulePreload: { polyfill: false },
    minify: 'esbuild',
    cssCodeSplit: true,
    target: 'es2020',
    sourcemap: false,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        minifyInternalExports: false,
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('vuetify')) return 'vuetify'
            if (id.includes('@apollo')) return 'apollo'
            if (id.includes('vue')) return 'vue-vendor'
          }
        }
      }
    }
  }
})
