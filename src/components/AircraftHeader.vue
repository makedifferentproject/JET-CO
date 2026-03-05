<template>
  <air-operator-header>
    <air-operator-title :label="$t('aircrafts')" />

    <q-expansion-item
      expand-separator
      icon="search"
      :label="$t('refine_your_search')"
      class="lt-sm q-mt-none expansion"
      dense
    >
      <aircraft-list-filters @filter="$emit('filter', $event)" />
    </q-expansion-item>
    <aircraft-list-filters
      @filter="$emit('filter', $event)"
      class="gt-xs"
    />
  </air-operator-header>
</template>

<script>
import AirOperatorHeader from 'components/AirOperatorHeader'
import AircraftListFilters from 'components/AircraftListFilters'
import AirOperatorTitle from 'components/AirOperatorTitle'

export default {
  name: 'AircraftHeader',
  components: {
    AirOperatorHeader,
    AirOperatorTitle,
    AircraftListFilters
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.expansion {
  flex: 1 1 auto;
}
</style>
