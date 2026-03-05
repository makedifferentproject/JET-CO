<template>
  <air-operator-header>
    <air-operator-title :label="$t('label.directory')" />
    <q-expansion-item
      expand-separator
      icon="search"
      :label="$t('refine_your_search')"
      class="lt-sm q-mt-none expansion"
      dense
    >
      <company-list-filters @filter="$emit('filter', $event)" />
    </q-expansion-item>
    <company-list-filters
      @filter="$emit('filter', $event)"
      class="gt-xs"
    />
  </air-operator-header>
</template>

<script>
import AirOperatorHeader from 'components/AirOperatorHeader'
import CompanyListFilters from 'components/CompanyListFilters'
import AirOperatorTitle from 'components/AirOperatorTitle'

export default {
  name: 'CompanyListHeader',
  components: {
    AirOperatorHeader,
    AirOperatorTitle,
    CompanyListFilters
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.expansion {
  flex: 1 1 auto;
}
</style>
