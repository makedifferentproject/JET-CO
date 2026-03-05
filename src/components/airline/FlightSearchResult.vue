<template>
  <div>
    <flight-search-result-summary v-if="!hideTop" class="q-my-md"></flight-search-result-summary>

    <div class="text-right" v-if="!hideTop">
      <sort-search-results :results="results"></sort-search-results>
    </div>

    <div class="row resultZone">

      <div class="q-mt-xl padding-mobile">
        <q-expansion-item
          icon="search"
          :label="$t('refine_your_search')"
          :header-style="{backgroundColor:'#fff'}"
          :default-opened="true"
          class="shadow-2"
        >
          <live-quote-form-wrapper-three class="topForm">
            <live-quote-form-three @submit="onSubmitThree" />
            <live-quote-submit-btn-three
              @submit="onSubmitThree"
              class="q-my-md text-center"
            />
          </live-quote-form-wrapper-three>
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
            :key="result.id"
          >
            <flight-search-result-item :aircraftResult="result" :texts="texts"></flight-search-result-item>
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
import FlightSearchResultSummary from 'components/airline/FlightSearchResultSummary'
import FlightSearchResultItem from 'components/airline/FlightSearchResultItem'
import SortSearchResults from 'components/SortSearchResults'

import LiveQuoteFormWrapperThree from 'components/LiveQuoteFormWrapperThree'
import LiveQuoteFormThree from 'components/LiveQuoteFormThree'
import LiveQuoteSubmitBtnThree from 'components/LiveQuoteSubmitBtnThree'

import queryString from 'query-string'

export default {
  name: 'FlightSearchResult',
  props:{
    hideTop: {
      type: Boolean,
      default: false
    }
  },
  components: {
    FlightSearchResultSummary,
    FlightSearchResultItem,
    SortSearchResults,
    LiveQuoteFormWrapperThree,
    LiveQuoteFormThree,
    LiveQuoteSubmitBtnThree
  },
  data () {
    return {
      currentIndex: 2,
      results: this.$store.state.flightSearch.aircraftResults.slice()

    }
  },
  computed: {
    items () {
      return this.results.slice(0, (this.currentIndex + 1) * 20)
    },
    texts () {
      return this.$store.state.flightSearch.texts
    }
  },
  methods: {
    onLoad (index, done) {
      if ((this.currentIndex + 1) * 20 < this.$store.state.flightSearch.aircraftResults.length) {
        this.currentIndex = index
      }
      done()
    },
    onSubmitThree () {
      let queries = this.$store.getters['flightSearch/buildQueryParamsThree']()

      // console.log('queries', queries)
      let baseUrl = this.$router.resolve({ name: 'live_quote_result_three' }).path
      let url = queryString.stringifyUrl(
        { url: baseUrl, query: queries },
        { arrayFormat: 'bracket' }
      )

      this.$router.push(url)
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
