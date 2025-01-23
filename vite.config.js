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
        configFile: 'src/styles/vuetify/settings.scss'
      }
    }),
    !process.env.STORYBOOKBUILD &&
      federation({
        name: 'shared',
        filename: 're.js',
        exposes: {
          './CallsHistoryWidget': './src/components/CallsHistoryWidget.vue',
          './SharedView': './src/views/SharedView.vue',
          './SPhoneField': './src/components/SPhoneField.vue',
          './SPhoneToolbox': './src/components/SPhoneToolbox.vue',
          './SSnackbarQueue': './src/components/SSnackbarQueue.vue',
          './LanguageSwitch': './src/components/LanguageSwitch.vue',
          './AudioPlayer': './src/components/AudioPlayer.vue',
          // './SBtn': './src/components/SBtn.vue',
          // './SBtnGroup': './src/components/SBtnGroup.vue',
          './SForm': './src/components/SForm.vue',
          './ConfirmDialog': './src/components/ConfirmDialog.vue',
          './STimeField': './src/components/STimeField.vue',
          './STimePicker': './src/components/STimePicker.vue',
          './SDateField': './src/components/SDateField.vue',
          './SDatePicker': './src/components/SDatePicker.vue',
          './SBottomMenu': './src/components/SBottomMenu.vue',
          './SSearchField': './src/components/SSearchField.vue',
          './SPasswordField': './src/components/SPasswordField.vue',
          './SEmailField': './src/components/SEmailField.vue',
          './UaCompanyNameField': './src/components/UaCompanyNameField.vue',
          // './SHighlightField': './src/components/SHighlightField.vue',
          './SGeolocationField': './src/components/SGeolocationField.vue',
          './SSiteField': './src/components/SSiteField.vue',

          // від 23.01.2025
          './ExchangeRates': './src/components/ExchangeRates.vue',
          './PhoneContextMenu': './src/components/PhoneContextMenu.vue',
          './PhoneTextParser': './src/components/PhoneTextParser.vue',
          './Weather': './src/components/Weather.vue',
          './WeatherCharts': './src/components/WeatherCharts.vue',
          './WeatherContent': './src/components/WeatherContent.vue'
        },
        shared: ['vue', 'vuetify', '@vueuse/core']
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
  build: {
    modulePreload: false,
    minify: false,
    cssCodeSplit: true,
    sourcemap: false,
    brotliSize: false,
    rollupOptions: {
      output: {
        minifyInternalExports: false
      }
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
        api: 'modern-compiler',
        quietDeps: true,
        precision: 8
      }
    }
  }
})
