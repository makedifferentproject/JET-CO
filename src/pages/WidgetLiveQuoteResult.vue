<template>
  <q-page>
    <div class="row justify-center">
      <div class="col-12 col-md-10 col-lg-8 col-xl-6">
        <flight-search-result v-if="$store.state.flightSearch.lastSearch"></flight-search-result>
      </div>
    </div>
    <quote-request-float-action-btn :to="{name: 'widget_live_quote_reserve', params: {id: $route.params.id}}"></quote-request-float-action-btn>
    <base-page-scroller />
  </q-page>
</template>

<script>
import { Loading } from 'quasar'
import parseFlightSearchQuery from 'src/utilities/parseFlightSearchQuery'

import scrollTopMixin from 'mixins/scrollTopMixin'
import FlightSearchResult from 'components/FlightSearchResult'
import QuoteRequestFloatActionBtn from 'components/QuoteRequestFloatActionBtn'

export default {
  name: 'PageWidgetLiveQuoteResult',
  preFetch ({ store, redirect, currentRoute, ssrContext }) {
    // console.log('query params', currentRoute.query)
    if (Object.keys(currentRoute.query).length > 0 && store.state.flightSearch.lastUrlSearch !== currentRoute.fullPath) {
      Loading.show()

      store.commit('flightSearch/resetSearch')

      // console.log('full path', currentRoute.fullPath)
      let queries = parseFlightSearchQuery(currentRoute)

      // console.log('queries', queries)

      return store.dispatch('flightSearch/postFlightSearch', {
        lastUrlSearch: currentRoute.fullPath,
        payload: queries
      })
        .then((r) => {
          Loading.hide()
        })
        .catch(() => {
          Loading.hide()
          ssrContext.res.redirect(`/embed/live-quote/${currentRoute.params.id}/1`)
        })
    } else {
      // console.log('no query params')
      // redirect('/')
      if (!store.state.flightSearch.lastSearch) {
        ssrContext.res.redirect(`/embed/live-quote/${currentRoute.params.id}/1`)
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
  ]
}
</script>
