<template>
  <base-leg
    :fallbackImageName="fallbackImageName"
    :aircraft="aircraftResult.aircraft"
    :company="aircraftResult.aircraft.ownedBy"
    :price="price"
    :localizedDurations="aircraftResult.localizedLegDurations"
    isEstimatedPrice
    :hasStops="aircraftResult.doesOneLegHaveStop"
    :estimatedCarbonFare="aircraftResult.estimatedCarbonFare"
  >
    <template>
      <flight-search-result-reserve-btn
        :aircraftResult="aircraftResult"
      ></flight-search-result-reserve-btn>
    </template>
  </base-leg>
</template>

<script>
import FlightSearchResultReserveBtn from 'components/FlightSearchResultReserveBtn'

export default {
  name: 'FlightSearchResultItem',
  components: {
    FlightSearchResultReserveBtn
  },
  props: {
    aircraftResult: {
      type: Object,
      required: true
    }
  },
  computed: {
    fallbackImageName () {
      return this.$store.state.flightSearch.lastSearch.typeAircraft + '.jpg'
    },
    price () {
      return this.aircraftResult.estimatedFare
    }
  }
}
</script>
