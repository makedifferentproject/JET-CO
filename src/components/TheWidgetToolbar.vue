<template>
  <q-header
    class="bg-transparent"
    reveal
  >
    <q-toolbar>
      <q-space />
      <the-toolbar-select-locale-btn></the-toolbar-select-locale-btn>
      <the-toolbar-money-select v-if="$store.state.currency.exchangeRates" />
    </q-toolbar>
  </q-header>
</template>

<script>
import TheToolbarMoneySelect from 'components/TheToolbarMoneySelect'
import TheToolbarSelectLocaleBtn from 'components/TheToolbarSelectLocaleBtn'
export default {
  name: 'TheWidgetToolbar',
  components: {
    TheToolbarMoneySelect,
    TheToolbarSelectLocaleBtn
  }
}
</script>
