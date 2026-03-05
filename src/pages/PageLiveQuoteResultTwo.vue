<template>
  <q-page>
    <div class="row justify-center">
      <div class="col-12 col-md-10 col-lg-8 col-xl-6">
        <flight-search-result v-if="$store.state.flightSearch.lastSearch"></flight-search-result>
      </div>
    </div>
    <quote-request-float-action-btn></quote-request-float-action-btn>
    <base-page-scroller />
  </q-page>
</template>

<script>
import { Loading } from 'quasar'
import queryString from 'query-string'
import parseFlightSearchQuery from 'src/utilities/parseFlightSearchQuery'

import scrollTopMixin from 'mixins/scrollTopMixin'
import FlightSearchResult from 'components/tour/FlightSearchResult'
import QuoteRequestFloatActionBtn from 'components/QuoteRequestFloatActionBtn'

export default {
  name: 'PageLiveQuoteResultTwo',
  preFetch ({ store, redirect, currentRoute }) {
    // console.log('query params', currentRoute.query)
    if (Object.keys(currentRoute.query).length > 0 && store.state.flightSearch.lastUrlSearch !== currentRoute.fullPath) {
      Loading.show()

      store.commit('flightSearch/resetSearchTwo')

      // console.log('full path', currentRoute.fullPath)
      let queries = parseFlightSearchQuery(currentRoute)
      // console.log('queries', queries)

      return store.dispatch('flightSearch/postFlightSearchTwo', {
        lastUrlSearch: currentRoute.fullPath,
        payload: queries
      })
        .then(() => {
          Loading.hide()
        })
        .catch(() => {
          Loading.hide()
          redirect('/')
        })
    } else {
      // console.log('no query params')
      // redirect('/')
      if (!store.state.flightSearch.lastSearch) {
        redirect('/')
      }
    }
  },
  created(){
    var currentRoute = this.$route;
    var store = this.$store;

    // console.log('query params', currentRoute.query)
    if (Object.keys(currentRoute.query).length > 0 && store.state.flightSearch.lastUrlSearch !== currentRoute.fullPath) {
      Loading.show()

      store.commit('flightSearch/resetSearchTwo')

      // console.log('full path', currentRoute.fullPath)
      let queries = parseFlightSearchQuery(currentRoute)
      // console.log('queries', queries)

      return store.dispatch('flightSearch/postFlightSearchTwo', {
        lastUrlSearch: currentRoute.fullPath,
        payload: queries
      })
        .then(() => {
          Loading.hide()
        })
        .catch(() => {
          Loading.hide()
          // redirect('/')
        })
    } else {
      // console.log('no query params')
      // redirect('/')
      if (!store.state.flightSearch.lastSearch) {
        // redirect('/')
      }
    }
  },
  meta () {
    return {
      title: this.$t('searchAFlight') + this.$store.getters['meta/appendedTitle']
    }
  },
  components: {
    FlightSearchResult,
    QuoteRequestFloatActionBtn
  },
  mixins: [
    scrollTopMixin
  ],
  methods:{
  }
}
</script>

<style>
</style>
