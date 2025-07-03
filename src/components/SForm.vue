<script setup>
import { ref, useTemplateRef } from 'vue'
import { VBtnGroup } from 'vuetify/lib/components/index.mjs'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { useDisplay } from 'vuetify'
import { useVirtualKeyboard } from '@/composables/useVirtualKeyboard'

const model = defineModel()
const emit = defineEmits(['submit', 'cancel'])

const props = defineProps({
  class: [String, Array, Object],
  style: {
    type: [String, Array, Object],
    default: null
  },
  title: {
    type: String
  },
  titleOff: {
    type: Boolean,
    default: false
  },
  hideCloseIcon: {
    type: Boolean,
    default: false
  },
  variant: {
    type: String,
    default: 'default',
    validator(value, props) {
      return [
        'default',
        'submit',
        'add',
        'save',
        'close',
        'send',
        'edit',
        'confirm',
        'warning',
        'time',
        'date'
      ].includes(value)
    }
  },
  width: {
    type: [String, Number],
    default: '600px'
  },
  minWidth: {
    type: [String, Number]
  },
  height: {
    type: [String, Number],
    default: '520px'
  },
  minHeight: {
    type: [String, Number]
  },
  cardTextClass: {
    type: String
  },
  manualClose: {
    type: Boolean,
    default: false
  }
})

const { mobile } = useDisplay()
const sform = useTemplateRef('sform')

const desktopBtnHeight = ref(60)
const mobileBtnHeight = ref(60)

async function submit() {
  const { valid } = await sform.value.validate()
  if (!valid) return

  emit('submit')

  if (!props.manualClose) {
    close()
  }
}

function close() {
  emit('cancel')
  model.value = false
}

const { height: virtualKeyboardHeight, visible: virtualKeyboardVisible } = useVirtualKeyboard()
</script>

<template>
  <v-dialog
    v-model="model"
    :width="mobile ? '' : width"
    :min-width="mobile ? '' : minWidth"
    :height="mobile ? '100dvh' : convertToUnit(height)"
    :min-height="minHeight"
    :fullscreen="mobile"
    persistent
  >
    <v-form ref="sform" class="sform d-block d-md-flex" validate-on="submit" @submit.prevent="submit">
      <v-card :height="mobile ? '100dvh' : convertToUnit(height)">
        <v-card-title
          v-if="!titleOff && !mobile"
          class="title pr-2 text-uppercase bg-primary d-flex justify-space-between align-center"
        >
          <div>{{ title }}</div>
          <s-btn v-if="!hideCloseIcon" color="white" icon="mdi-close" @click.stop="close" />
        </v-card-title>
        <v-card-text
          class="overflow-y-auto s-form-body"
          :class="(cardTextClass ? cardTextClass : 'pa-3') + (titleOff ? ' s-form-body--without-title' : '')"
        >
          <slot />
        </v-card-text>
        <v-card-actions class="ma-0 pa-0" v-if="!mobile">
          <template v-if="variant == 'submit'">
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                :height="desktopBtnHeight"
                prepend-icon="mdi-check"
                icon-size="32"
                style="font-size: 20px"
                block
                >Зрозуміло
              </f-btn>
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'add'">
            <v-btn-group class="w-100 fill-height" divided>

              
              <f-btn
                type="submit"
                :height="desktopBtnHeight"
                color="success"
                prepend-icon="mdi-plus"
                width="50%"
                icon-size="32"
                style="font-size: 20px"
                >Додати</f-btn
              >
              <f-btn
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                width="50%"
                @click.stop="close"
                icon-size="32"
                style="font-size: 20px"
                >Скасувати</f-btn
              >
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'save'">
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                :height="desktopBtnHeight"
                color="success"
                prepend-icon="mdi-content-save"
                width="50%"
                icon-size="32"
                style="font-size: 20px"
                >Зберегти</f-btn
              >
              <f-btn
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                width="50%"
                icon-size="32"
                style="font-size: 20px"
                @click.stop="close"
                >Скасувати</f-btn
              >
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'close'">
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                icon-size="32"
                style="font-size: 20px"
                block
                >Закрити</f-btn
              >
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'send'">
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                :height="desktopBtnHeight"
                color="success"
                prepend-icon="mdi-send"
                width="50%"
                icon-size="32"
                style="font-size: 20px"
                >Надіслати</f-btn
              >
              <f-btn
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                width="50%"
                icon-size="32"
                style="font-size: 20px"
                @click.stop="close"
                >Скасувати</f-btn
              >
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'edit'">
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                color="success"
                :height="desktopBtnHeight"
                prepend-icon="mdi-content-save"
                icon-size="32"
                style="font-size: 20px"
                block
                >Зберегти</f-btn
              >
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'confirm'">
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                :height="desktopBtnHeight"
                color="error"
                prepend-icon="mdi-trash-can"
                width="50%"
                icon-size="32"
                style="font-size: 20px"
                >Видалити</f-btn
              >
              <f-btn
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                width="50%"
                icon-size="32"
                style="font-size: 20px"
                @click.stop="close"
                >Залишити</f-btn
              >
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'warning'">
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                color="warning"
                :height="desktopBtnHeight"
                prepend-icon="mdi-check"
                icon-size="32"
                style="font-size: 20px"
                block
                >Зрозуміло</f-btn
              >
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'time'">
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                :height="desktopBtnHeight"
                prepend-icon="mdi-clock-outline"
                icon-size="32"
                style="font-size: 20px"
                block
                >Обрати</f-btn
              >
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'date'">
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                :height="desktopBtnHeight"
                prepend-icon="mdi-calendar-check"
                icon-size="32"
                style="font-size: 20px"
                block
                >Обрати</f-btn
              >
            </v-btn-group>
          </template>
          <template v-else>
            <v-btn-group class="w-100 fill-height" divided>
              <f-btn
                type="submit"
                color="success"
                :height="desktopBtnHeight"
                width="50%"
                prepend-icon="mdi-check"
                icon-size="32"
                style="font-size: 20px"
              >
                Так
              </f-btn>
              <f-btn
                :height="desktopBtnHeight"
                width="50%"
                prepend-icon="mdi-close"
                icon-size="32"
                style="font-size: 20px"
                @click.stop="close"
                >Ні</f-btn
              >
            </v-btn-group>
          </template>
        </v-card-actions>
        <v-card-actions
          v-else
          class="ma-0 pa-0"
          :style="
            virtualKeyboardVisible
              ? `margin-bottom: ${virtualKeyboardHeight ?? 0 + 60}px!important;`
              : ''
          "
        >
          <template v-if="variant == 'submit'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-check"
                icon-size="32"
                style="font-size: 20px"
                class="flex-grow-1"
              />
              <slot name="additional-mobile-btns" />
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'add'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-plus"
                class="flex-grow-1"
                style="font-size: 20px"
                icon-size="32"
              />
              <slot name="additional-mobile-btns" />
              <s-btn
                :height="mobileBtnHeight"
                icon="mdi-close"
                class="flex-grow-1"
                icon-size="32"
                style="font-size: 20px"
                @click.stop="close"
              />
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'save'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-content-save"
                class="flex-grow-1"
                style="font-size: 20px"
                icon-size="32"
              />
              <slot name="additional-mobile-btns" />
              <s-btn
                :height="mobileBtnHeight"
                icon="mdi-close"
                class="flex-grow-1"
                icon-size="32"
                style="font-size: 20px"
                @click.stop="close"
              />
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'close'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-close"
                icon-size="32"
                style="font-size: 20px"
                class="flex-grow-1"
              />
              <slot name="additional-mobile-btns" />
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'send'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-send"
                class="flex-grow-1"
                style="font-size: 20px"
                icon-size="32"
              />
              <slot name="additional-mobile-btns" />
              <s-btn
                :height="mobileBtnHeight"
                icon="mdi-close"
                class="flex-grow-1"
                icon-size="32"
                style="font-size: 20px"
                @click.stop="close"
              />
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'edit'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-content-save"
                icon-size="32"
                style="font-size: 20px"
                class="flex-grow-1"
              />
              <slot name="additional-mobile-btns" />
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'confirm'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-trash-can"
                class="flex-grow-1"
                icon-size="32"
                style="font-size: 20px"
              />
              <slot name="additional-mobile-btns" />
              <s-btn
                :height="mobileBtnHeight"
                icon="mdi-close"
                class="flex-grow-1"
                icon-size="32"
                style="font-size: 20px"
                @click.stop="close"
              />
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'warning'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-check"
                icon-size="32"
                style="font-size: 20px"
                class="flex-grow-1"
              />
              <slot name="additional-mobile-btns" />
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'time'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-clock-outline"
                icon-size="32"
                style="font-size: 20px"
                class="flex-grow-1"
              />
              <slot name="additional-mobile-btns" />
            </v-btn-group>
          </template>
          <template v-else-if="variant == 'date'">
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-calendar-check"
                icon-size="32"
                style="font-size: 20px"
                class="flex-grow-1"
              />
              <slot name="additional-mobile-btns" />
            </v-btn-group>
          </template>
          <template v-else>
            <v-btn-group class="w-100 border-t fill-height" divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                class="flex-grow-1"
                icon="mdi-check"
                style="font-size: 20px"
                icon-size="32"
              />
              <slot name="additional-mobile-btns" />
              <s-btn
                :height="mobileBtnHeight"
                class="flex-grow-1"
                icon="mdi-close"
                icon-size="32"
                style="font-size: 20px"
                @click.stop="close"
              />
            </v-btn-group>
          </template>
        </v-card-actions>
      </v-card>
    </v-form>
  </v-dialog>
  <slot name="activator" :props="{ onClick: () => (model = true) }" />
</template>

<style lang="scss" scoped>
.sform {
  .title {
    height: 60px;
  }
  .s-form-body {
    scrollbar-width: thin;
    max-height: calc(100dvh - 168px);
    min-height: 50px;
    &--without-title {
      max-height: calc(100dvh - 108px);
    }
    @media (max-width: 960px) {
      max-height: unset;
      min-height: unset;
    }
  }
}
</style>
