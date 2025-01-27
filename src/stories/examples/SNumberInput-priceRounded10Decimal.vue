<s-number-input 
    label="Ціна кртн 10 + коп"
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