<template>
  <div class=" jc-container q-mx-auto">
    <div class="row justify-center items-center no-wrap">
      <flight-search-result-summary-airports-item
        icon="flight_takeoff"
        :label="lastSearch.legs[0].airportStart.cityName"
      ></flight-search-result-summary-airports-item>

      <div class="col jc-line-flight q-mx-sm text-center">
        <favorite-btn
          :lastSearch="lastSearch"
          v-if="$store.getters['user/isAuthenticated']"
        ></favorite-btn>
      </div>

      <flight-search-result-summary-airports-item
        icon="flight_land"
        :label="lastSearch.legs[0].airportArrival.cityName"
        :isStart="false"
        v-if="searchParam.formType != 'tour'"
      ></flight-search-result-summary-airports-item>

      <flight-search-result-summary-airports-item
        icon="flight_land"
        :label="lastSearch.legs[0].airportStart.cityName"
        :isStart="false"
        v-else
      ></flight-search-result-summary-airports-item>
    </div>
  </div>
</template>

<script>
import FavoriteBtn from './FlightSearchResultSummaryAirportsFavoriteBtn'
import FlightSearchResultSummaryAirportsItem from 'components/FlightSearchResultSummaryAirportsItem'
export default {
  name: 'FlightSearchResultSummaryAirports',
  components: {
    FavoriteBtn,
    FlightSearchResultSummaryAirportsItem
  },
  computed: {
    lastSearch () {

      // if lastSearch is empty due to 0 result
      if(this.$store.state.flightSearch.lastSearch.legs.length == 0){
        return this.$store.state.flightSearch.searchParams
      }

      return this.$store.state.flightSearch.lastSearch
    },
    searchParam(){
      return this.$store.state.flightSearch.searchParams
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-line-flight
  border-bottom 1px solid $jc-yellow
  position relative
</style>
