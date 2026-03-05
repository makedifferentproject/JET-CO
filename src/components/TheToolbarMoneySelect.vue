<template>

  <div>

    <q-select
      bg-color="grey-3"
      v-model="model"
      @input="$store.commit('mutate', { property: 'currency.current', value: $event})"
      @update:model-value="$store.commit('mutate', { property: 'currency.current', value: $event})"
      :options="options"
      rounded
      outlined
      color="black"
      dense
      borderless
    >
      <template #option="props">
        <q-item
          v-bind="props.itemProps"
          v-on="props.itemEvents"
        >
          <q-item-section>
            {{props.opt}} {{ currency_symbols[props.opt] ?  `(${currency_symbols[props.opt]})`: ''}}
          </q-item-section>
        </q-item>
      </template>
    </q-select>
  </div>

</template>

<script>
export default {
  name: 'TheToolbarMoneySelect',
  data () {
    return {
      currency_symbols: {
        'USD': '$', // US Dollar
        'EUR': '€', // Euro
        'CRC': '₡', // Costa Rican Colón
        'GBP': '£', // British Pound Sterling
        'ILS': '₪', // Israeli New Sheqel
        'INR': '₹', // Indian Rupee
        'JPY': '¥', // Japanese Yen
        'KRW': '₩', // South Korean Won
        'NGN': '₦', // Nigerian Naira
        'PHP': '₱', // Philippine Peso
        'PLN': 'zł', // Polish Zloty
        'PYG': '₲', // Paraguayan Guarani
        'THB': '฿', // Thai Baht
        'UAH': '₴', // Ukrainian Hryvnia
        'VND': '₫' // Vietnamese Dong
      }
    }
  },
  computed: {
    model () {
      return this.$store.state.currency.current
    },
    options () {
      let currencies = Object.keys(this.$store.state.currency.exchangeRates.rates)
      return currencies.sort()
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
:deep(.q-field__append) {
  display: none;
}

.q-field--auto-height.q-field--dense :deep(.q-field__control), .q-field--auto-height.q-field--dense :deep(.q-field__native) {
  min-height: 25px;
}
</style>
