import SNumberInput from "@/components/SNumberInput.vue"
import SNumberInputQuantityCode from './examples/SNumberInput-quantity.vue?raw'
import SNumberInputDistanceCode from './examples/SNumberInput-distance.vue?raw'
import SNumberInputVolumeCode from './examples/SNumberInput-volume.vue?raw'
import SNumberInputCoefficientCode from './examples/SNumberInput-coefficient.vue?raw'
import SNumberInputPercentageCode from './examples/SNumberInput-percentage.vue?raw'
import SNumberInputDeltaCode from './examples/SNumberInput-delta.vue?raw'
import SNumberInputPriceCode from './examples/SNumberInput-price.vue?raw'
import SNumberInputPriceDecimalCode from './examples/SNumberInput-priceDecimal.vue?raw'
import SNumberInputPriceRounded10Code from './examples/SNumberInput-priceRounded10.vue?raw'
import SNumberInputPriceRounded10DecimalCode from './examples/SNumberInput-priceRounded10Decimal.vue?raw'
import SNumberInputTotalCode from './examples/SNumberInput-total.vue?raw'
import SNumberInputTotalDecimalCode from './examples/SNumberInput-totalDecimal.vue?raw'

export default {
  title: 'SLON/INPUTS/s-number-input',
  component: SNumberInput,
}

export const Default = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input v-bind="args" />
    `
  }),
  name: 'Default',
  args: {
    modelValue: 1000000,
    min: 0,
    max: 1000000,
    step: 1,
    hint: '',
    label: 'Ціна',
    prefix: '',
    suffix: 'грн',
    roundingMethod: '',
    inputMode: ''
  },
  argTypes: {
    roundingMethod: {
      type: 'enum',
      control: 'select',
      options: [
        'nearest',
        'floor',
        'ceil'
      ]
    },
    inputMode: {
      type: 'enum',
      control: 'select',
      options: [
        'numeric',
        'decimal',
      ]
    }
  },
  parameters: {
    //docs: { source: { code: SHighlightFieldDefault, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Quantity = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="КІЛЬК"
        suffix="шт"
        max-width="5ch"
        :maxLength="2"
        :min="0"
        :max="99"
        :step="1"
        :displayPrecision="0"
        :roundingValue="1"
        roundingMethod="nearest"
        inputmode="numeric"
        modelValue="99"
      />
    `
  }),
  name: 'Quantity',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputQuantityCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Distance = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="ВІДСТ"
        suffix="км"
        max-width="6ch"
        :maxLength="3"
        :min="1"
        :max="999"
        :step="1"
        :displayPrecision="0"
        :roundingValue="1"
        roundingMethod="nearest"
        inputmode="numeric"
        modelValue="999"
      />
    `
  }),
  name: 'Distance',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputDistanceCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Volume = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="ОБ’ЄМ"
        suffix="м³"
        max-width="11ch"
        :maxLength="8"
        :min="0.01"
        :max="99999.99"
        :step="1"
        :displayPrecision="2"
        :roundingValue="0.01"
        roundingMethod="nearest"
        inputmode="decimal"
        modelValue="99999.99"
      />
    `
  }),
  name: 'Volume',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputVolumeCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Coefficient = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="КФЦНТ"
        max-width="8ch"
        :maxLength="5"
        :min="0"
        :max="99.99"
        :step="0.01"
        :displayPrecision="2"
        :roundingValue="0.01"
        roundingMethod="nearest"
        inputmode="decimal"
        modelValue="99.99"
      />
    `
  }),
  name: 'Coefficient',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputCoefficientCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Percentage = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="ВІДСОТ"
        suffix="%"
        max-width="8ch"
        :maxLength="6"
        :min="-99.99"
        :max="99.99"
        :step="0.1"
        :displayPrecision="2"
        :roundingValue="0.01"
        roundingMethod="nearest"
        inputmode="decimal"
        modelValue="-99.99"
      />
    `
  }),
  name: 'Percentage',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputPercentageCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Delta = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="ДЕЛЬТА"
        suffix="Δ"
        max-width="9ch"
        :maxLength="6"
        :min="-99999"
        :max="99999"
        :step="10"
        :displayPrecision="0"
        :roundingValue="1"
        roundingMethod="nearest"
        inputmode="numeric"
        modelValue="-99999"
      />
    `
  }),
  name: 'Delta',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputDeltaCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Price = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="ЦІНА"
        suffix="грн/м³"
        max-width="11ch"
        :maxLength="5"
        :min="0"
        :max="99999"
        :step="10"
        :displayPrecision="0"
        :roundingValue="1"
        roundingMethod="ceil"
        inputmode="numeric"
        modelValue="99999"
      />
    `
  }),
  name: 'Price',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputPriceCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PriceDecimal = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="ЦІНА + КОП"
        suffix="грн/м³"
        max-width="13ch"
        :maxLength="8"
        :min="0"
        :max="99999.99"
        :step="10"
        :displayPrecision="2"
        :roundingValue="0.01"
        roundingMethod="ceil"
        inputmode="decimal"
        modelValue="99999.99"
      />
    `
  }),
  name: 'PriceDecimal',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputPriceDecimalCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PriceRounded10 = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="ЦІНА КРТН 10"
        suffix="грн/м³"
        max-width="11ch"
        :maxLength="5"
        :min="0"
        :max="99999"
        :step="10"
        :displayPrecision="0"
        :roundingValue="10"
        roundingMethod="ceil"
        inputmode="numeric"
        modelValue="99990"
      />
    `
  }),
  name: 'PriceRounded10',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputPriceRounded10Code, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const PriceRounded10Decimal = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="ЦІНА КРТН 10 + КОП"
        suffix="грн/м³"
        max-width="13ch"
        :maxLength="8"
        :min="0"
        :max="99999.99"
        :step="10"
        :displayPrecision="2"
        :roundingValue="10"
        roundingMethod="ceil"
        inputmode="decimal"
        modelValue="99990.00"
      />
    `
  }),
  name: 'PriceRounded10Decimal',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputPriceRounded10DecimalCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const Total = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="СУМА"
        suffix="грн"
        max-width="13ch"
        :maxLength="9"
        :min="0"
        :max="999999999"
        :step="100"
        :displayPrecision="0"
        :roundingValue="1"
        roundingMethod="nearest"
        inputmode="numeric"
        modelValue="999999999"
      />
    `
  }),
  name: 'Total',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputTotalCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}

export const TotalDecimal = {
  render: (args) => ({
    components: { SNumberInput },
    setup() {
      return { args }
    },
    template: `
      <s-number-input 
        label="СУМА + КОП"
        suffix="грн"
        max-width="15ch"
        :maxLength="12"
        :min="0"
        :max="999999999.99"
        :step="100"
        :displayPrecision="2"
        :roundingValue="0.01"
        roundingMethod="nearest"
        inputmode="decimal"
        modelValue="999999999.99"
      />
    `
  }),
  name: 'TotalDecimal',
  args: {},
  argTypes: {},
  parameters: {
    docs: { source: { code: SNumberInputTotalDecimalCode, format: true, language: 'html' } },
    viewport: { defaultViewport: 'responsive' }
  }
}


