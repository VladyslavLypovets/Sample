<s-number-input 
    label="Сума + коп"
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