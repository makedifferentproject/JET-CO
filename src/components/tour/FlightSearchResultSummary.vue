<template>
  <div class="text-uppercase">
    <flight-search-result-summary-num-result />
    <flight-search-result-summary-airports v-if="$store.state.flightSearch.lastSearch"></flight-search-result-summary-airports>
  </div>
</template>

<script>
import FlightSearchResultSummaryAirports from 'components/FlightSearchResultSummaryAirports'
import FlightSearchResultSummaryNumResult from 'components/tour/FlightSearchResultSummaryNumResult'
export default {
  name: 'FlightSearchResultSummary',
  components: {
    FlightSearchResultSummaryAirports,
    FlightSearchResultSummaryNumResult
  }
}
</script>
