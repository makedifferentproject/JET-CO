<template>
  <div>
    <flight-search-result-summary class="q-my-md" v-if="!hideTop"></flight-search-result-summary>

    <div class="row resultZone">

      <div class="q-mt-xl padding-mobile">
        <q-expansion-item
          icon="search"
          :label="$t('refine_your_search')"
          :header-style="{backgroundColor:'#fff'}"
          :default-opened="true"
          class="shadow-2"
        >
          <live-quote-form-wrapper class="topForm">
            <live-quote-form @submit="onSubmit" />
            <live-quote-submit-btn
              @submit="onSubmit"
              class="q-my-md text-center"
            />
          </live-quote-form-wrapper>
        </q-expansion-item>
        <!-- <div v-if="!hideTop">
          <q-btn
            icon="search"
            class="shadow-1"
            :ripple="true"
            color="primary"
            text-color="black"
            :label="$t('label.discover_flights')"
            style="width:100%; border-radius: 4px;"
            size="md"
            to="/"
          />
        </div> -->
      </div>
      <div>
        <q-infinite-scroll
          @load="onLoad"
          :offset="450"
          v-if="$store.state.flightSearch.aircraftResults.length > 0"
          class="q-mt-xl"
        >
          <div
            v-for="result in items"
            :key="result.aircraft.id"
          >
            <flight-search-result-item :aircraftResult="result"></flight-search-result-item>
          </div>
          <template v-slot:loading>
            <div class="row justify-center q-my-md">
              <q-spinner-dots
                color="black"
                size="40px"
              ></q-spinner-dots>
            </div>
          </template>
        </q-infinite-scroll>
      </div>

    </div>
  </div>
</template>

<script>
import FlightSearchResultSummary from 'components/FlightSearchResultSummary'
import FlightSearchResultItem from 'components/FlightSearchResultItem'

import LiveQuoteFormWrapper from 'components/LiveQuoteFormWrapper'
import LiveQuoteForm from 'components/LiveQuoteForm'
import LiveQuoteSubmitBtn from 'components/LiveQuoteSubmitBtn'

import queryString from 'query-string'

export default {
  name: 'FlightSearchResult',
  props:{
    hideTop: {
      type: Boolean,
      default: false
    },
  },
  components: {
    FlightSearchResultSummary,
    FlightSearchResultItem,
    LiveQuoteFormWrapper,
    LiveQuoteForm,
    LiveQuoteSubmitBtn,
  },
  data () {
    return {
      currentIndex: 0
    }
  },
  computed: {
    items () {
      return this.$store.state.flightSearch.aircraftResults.slice(0, (this.currentIndex + 1) * 20)
    },
    typeFlight () {
      return this.$store.state.flightSearch.currentTab
    }
  },
  methods: {
    onLoad (index, done) {
      if ((this.currentIndex + 1) * 20 < this.$store.state.flightSearch.aircraftResults.length) {
        this.currentIndex = index
      }
      done()
    },
    onSubmit () {
      // console.log('on submit')
      let queries = this.$store.getters['flightSearch/buildQueryParams'](
        this.typeFlight
      )
      // console.log('queries', queries)

      // queries = this.checkLegs(queries)

      let baseUrl = this.$router.resolve({ name: 'live_quote_result' }).path
      let url = queryString.stringifyUrl(
        { url: baseUrl, query: queries },
        { arrayFormat: 'bracket' }
      )
      this.$router.push(url)
    },
    checkLegs(queries){

      if(queries.legs){
        queries.legs.forEach(leg => {
          if(typeof leg.airportStartLink != "undefined"){
            leg.airportStart = leg.airportStartLink
            leg.airportArrival = leg.airportArrivalLink
          }
        })
      }
      return queries
    }
  }
}
</script>

<style>
.topForm{
  background: #fff;
  border-radius: 3px;
  padding: 1px 10px;
}

.topForm .q-btn{
  font-size: 14px;
  letter-spacing: 1px;
}
.resultZone{
  display: grid;
  grid-template-columns: 300px 1fr;
  grid-gap: 1rem;
}
@media (max-width:1024px){
  .resultZone {
    grid-template-columns: 1fr;
  }
  .padding-mobile{
    padding: 1rem;
  }
}
</style>

