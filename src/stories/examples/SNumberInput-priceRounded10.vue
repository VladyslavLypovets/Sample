<s-number-input 
    label="Ціна кртн 10"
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