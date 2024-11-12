<script setup>
import { ref, useTemplateRef } from 'vue'
import SBtnGroup from './SBtnGroup.vue'
import SBtn from './SBtn.vue'
import { convertToUnit } from 'vuetify/lib/util/helpers.mjs'
import { useDisplay } from 'vuetify'
import { useVirtualKeyboard } from '@/composables/useVirtualKeyboard'

const model = defineModel()
const emit = defineEmits(['submit', 'cancel'])

defineProps({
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
  close()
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
    :height="mobile ? '100vh' : convertToUnit(height)"
    :min-height="minHeight"
    :fullscreen="mobile"
    persistent
  >
    <v-form ref="sform" class="sform" validate-on="submit" @submit.prevent="submit">
      <v-card :height="mobile ? '100vh' : convertToUnit(height)">
        <v-card-title
          v-if="!titleOff && !mobile"
          class="title pr-2 text-uppercase bg-primary d-flex justify-space-between align-center"
        >
          <div>{{ title }}</div>
          <s-btn v-if="!hideCloseIcon" color="white" icon="mdi-close" @click.stop="close" />
        </v-card-title>
        <v-card-text
          class="overflow-y-auto s-form-body"
          :class="cardTextClass ? cardTextClass : 'pa-3'"
        >
          <slot />
        </v-card-text>
        <v-card-actions class="ma-0 pa-0" v-if="!mobile">
          <template v-if="variant == 'submit'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                :height="desktopBtnHeight"
                prepend-icon="mdi-check"
                icon-size="32"
                :textSize="20"
                block
                filled
                >Зрозуміло</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'add'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                :height="desktopBtnHeight"
                color="success"
                prepend-icon="mdi-plus"
                width="50%"
                icon-size="32"
                :textSize="20"
                filled
                >Додати</s-btn
              >
              <s-btn
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                width="50%"
                icon-size="32"
                :textSize="20"
                filled
                @click.stop="close"
                >Скасувати</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'save'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                :height="desktopBtnHeight"
                color="success"
                prepend-icon="mdi-content-save"
                width="50%"
                icon-size="32"
                :textSize="20"
                filled
                >Зберегти</s-btn
              >
              <s-btn
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                width="50%"
                icon-size="32"
                :textSize="20"
                filled
                @click.stop="close"
                >Скасувати</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'close'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                icon-size="32"
                :textSize="20"
                block
                filled
                >Закрити</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'send'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                :height="desktopBtnHeight"
                color="success"
                prepend-icon="mdi-send"
                width="50%"
                icon-size="32"
                :textSize="20"
                filled
                >Надіслати</s-btn
              >
              <s-btn
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                width="50%"
                icon-size="32"
                :textSize="20"
                filled
                @click.stop="close"
                >Скасувати</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'edit'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                color="success"
                :height="desktopBtnHeight"
                prepend-icon="mdi-content-save"
                icon-size="32"
                :textSize="20"
                block
                filled
                >Зберегти</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'confirm'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                :height="desktopBtnHeight"
                color="error"
                prepend-icon="mdi-trash-can"
                width="50%"
                icon-size="32"
                :textSize="20"
                filled
                >Видалити</s-btn
              >
              <s-btn
                :height="desktopBtnHeight"
                prepend-icon="mdi-close"
                width="50%"
                icon-size="32"
                :textSize="20"
                filled
                @click.stop="close"
                >Залишити</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'warning'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                color="warning"
                :height="desktopBtnHeight"
                prepend-icon="mdi-check"
                icon-size="32"
                :textSize="20"
                block
                filled
                >Зрозуміло</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'time'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                :height="desktopBtnHeight"
                prepend-icon="mdi-clock-outline"
                icon-size="32"
                :textSize="20"
                block
                filled
                >Обрати</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'date'">
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                :height="desktopBtnHeight"
                prepend-icon="mdi-calendar-check"
                icon-size="32"
                :textSize="20"
                block
                filled
                >Обрати</s-btn
              >
            </s-btn-group>
          </template>
          <template v-else>
            <s-btn-group style="width: 100%" horizontal-divided>
              <s-btn
                type="submit"
                color="success"
                :height="desktopBtnHeight"
                width="50%"
                prepend-icon="mdi-check"
                icon-size="32"
                :textSize="20"
                filled
              >
                Так
              </s-btn>
              <s-btn
                :height="desktopBtnHeight"
                width="50%"
                prepend-icon="mdi-close"
                icon-size="32"
                :textSize="20"
                filled
                @click.stop="close"
                >Ні</s-btn
              >
            </s-btn-group>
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
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-check"
                icon-size="32"
                block
              />
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'add'">
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-plus"
                width="50%"
                icon-size="32"
              />
              <s-btn
                :height="mobileBtnHeight"
                icon="mdi-close"
                width="50%"
                icon-size="32"
                @click.stop="close"
              />
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'save'">
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-content-save"
                width="50%"
                icon-size="32"
              />
              <s-btn
                :height="mobileBtnHeight"
                icon="mdi-close"
                width="50%"
                icon-size="32"
                @click.stop="close"
              />
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'close'">
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-close"
                icon-size="32"
                block
              />
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'send'">
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-send"
                width="50%"
                icon-size="32"
              />

              <s-btn
                :height="mobileBtnHeight"
                icon="mdi-close"
                width="50%"
                icon-size="32"
                @click.stop="close"
              />
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'edit'">
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-content-save"
                icon-size="32"
                block
              />
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'confirm'">
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-trash-can"
                width="50%"
                icon-size="32"
              />
              <s-btn
                :height="mobileBtnHeight"
                icon="mdi-close"
                width="50%"
                icon-size="32"
                @click.stop="close"
              />
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'warning'">
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-check"
                icon-size="32"
                block
              />
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'time'">
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-clock-outline"
                icon-size="32"
                block
              />
            </s-btn-group>
          </template>
          <template v-else-if="variant == 'date'">
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                icon="mdi-calendar-check"
                icon-size="32"
                block
              />
            </s-btn-group>
          </template>
          <template v-else>
            <s-btn-group class="w-100 border-t" horizontal-divided>
              <s-btn
                type="submit"
                :height="mobileBtnHeight"
                width="50%"
                icon="mdi-check"
                icon-size="32"
              />
              <s-btn
                :height="mobileBtnHeight"
                width="50%"
                icon="mdi-close"
                icon-size="32"
                @click.stop="close"
              />
            </s-btn-group>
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
    padding-top: 24px!important;
  }
}
</style>
