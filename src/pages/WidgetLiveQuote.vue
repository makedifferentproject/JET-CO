<template>
  <q-page class="q-px-sm q-pb-sm">

    <div
      class="q-mx-auto liveQuoteWrapper"
    >

      <widget-tabs
        :tab="$store.state.flightSearch.currentTab"
        class="q-mb-md"
        :has-live-quote-authorization="hasLiveQuoteAuthorization"
        :has-empty-leg-authorization="hasEmptyLegAuthorization"
        :num-empty-legs="numEmptyLegs"
      />

      <q-tab-panels
        v-model="panel"
        animated
        class="shadow-1 rounded-borders q-mx-auto"
      >
        <q-tab-panel
          name="live-quote"
          class="q-pt-none q-px-none"
        >

          <live-quote-form-wrapper>
            <live-quote-form
              hide-aircraft-category
              hide-medical-input
              hide-cargo-input
              hide-more-options
              hide-tabs-navigation
              :hide-type-aircraft="!companyHasPrivateJet || !companyHasHelicopter"
            />

            <live-quote-submit-btn
              @submit="onSubmit"
              class="q-my-md text-center"
            />
          </live-quote-form-wrapper>

        </q-tab-panel>

      </q-tab-panels>
    </div>
    <widget-powered-by class="q-mt-md" />
  </q-page>
</template>

<script>
import queryString from 'query-string'
import { Loading } from 'quasar'
import LiveQuoteFormWrapper from 'components/LiveQuoteFormWrapper'
import LiveQuoteForm from 'components/LiveQuoteForm.vue'
import LiveQuoteSubmitBtn from 'components/LiveQuoteSubmitBtn'
import WidgetPoweredBy from 'components/WidgetPoweredBy'
import WidgetTabs from 'components/WidgetTabs'

export default {
  name: 'PageWidgetLiveQuote',
  components: {
    LiveQuoteFormWrapper,
    LiveQuoteForm,
    LiveQuoteSubmitBtn,
    WidgetPoweredBy,
    WidgetTabs
  },
  preFetch ({ store, redirect, currentRoute, ssrContext }) {
    Loading.show()
    return store.dispatch('fetchItem', {
      url: '/api/iframe_authorizations/' + currentRoute.params.id
    })
      .then((r) => {
        store.commit('mutate', {
          property: 'iframeAuthorization.current',
          value: r.data
        })

        let numEmptyLegs = store.dispatch('fetchItems', {
          url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=1&aircraft.ownedBy.id=' + r.data.company.id,
          commits: {
            'emptyLegs.totalItems': 'hydra:totalItems'
          }
        })

        let hasPrivateJet = store.dispatch('fetchItems', {
          url: `/api/companies?itemsPerPage=1&aircrafts.type=private_jet&id=${r.data.company.id}`
        })
          .then(r => {
            store.commit('mutate', {
              property: 'flightSearch.companyHasPrivateJet',
              value: r.data['hydra:member'].length === 1
            })
          })

        let hasHelicopter = store.dispatch('fetchItems', {
          url: `/api/companies?itemsPerPage=1&aircrafts.type=helicopter&id=${r.data.company.id}`
        })
          .then(r => {
            store.commit('mutate', {
              property: 'flightSearch.companyHasHelicopter',
              value: r.data['hydra:member'].length === 1
            })
          })

        return Promise.all([numEmptyLegs, hasPrivateJet, hasHelicopter])
      })
      .then(() => {
        let typeAircraft = store.state.flightSearch.searchParams.typeAircraft
        let aircraftCategory = store.state.flightSearch.searchParams.aircraftCategory
        // console.log('aircraftcategory', aircraftCategory)
        if (!store.state.flightSearch.companyHasPrivateJet && store.state.flightSearch.companyHasHelicopter) {
          typeAircraft = 'helicopter'
          aircraftCategory = null
        }
        store.commit('flightSearch/setDefaultsWidgetLiveQuote', { typeAircraft, aircraftCategory })
        Loading.hide()
      })
      .catch(e => {
        Loading.hide()
        ssrContext.res.redirect(`/`)
      })
  },
  data () {
    return {
      panel: 'live-quote'
    }
  },
  computed: {
    typeFlight () {
      return this.$store.state.flightSearch.currentTab
    },
    numEmptyLegs () {
      let num = this.$store.state.emptyLegs.totalItems
      return num || 0
    },
    iframeAuthorization () {
      return this.$store.state.iframeAuthorization.current
    },
    hasLiveQuoteAuthorization () {
      return this.iframeAuthorization.types.indexOf('live-quote') !== -1
    },
    hasEmptyLegAuthorization () {
      return this.iframeAuthorization.types.indexOf('empty-legs') !== -1
    },
    companyHasPrivateJet () {
      return this.$store.state.flightSearch.companyHasPrivateJet
    },
    companyHasHelicopter () {
      return this.$store.state.flightSearch.companyHasHelicopter
    }
  },
  methods: {
    onSubmit () {
      // console.log('on submit')
      let queries = this.$store.getters['flightSearch/buildQueryParams'](this.typeFlight)
      // console.log('queries', queries)
      queries.company = this.$store.state.iframeAuthorization.current.company['@id']
      let baseUrl = this.$router.resolve({ name: 'widget_live_quote_result' }).resolved.path
      let url = queryString.stringifyUrl({ url: baseUrl, query: queries }, { arrayFormat: 'bracket' })
      this.$router.push(url)
    }
  }
}
</script>

<style module lang="stylus" scoped>@require '../css/app.styl';
.liveQuoteWrapper {
  max-width: 600px;
}
</style>
