<template>
  <q-page>
    <!-- content -->
    <div class="row justify-center">
      <div class="col-12 col-md-10 col-lg-8">
        <base-title
          icon="img:/statics/trefle.svg"
          class="q-mb-lg q-mt-md"
          :title="title"
        > </base-title>

        <empty-legs-infinite-scroll
          :legs="legs"
          v-if="$store.state.emptyLegs.all.length > 0"
        />

        <base-banner-fallback
          :label="$t('label.no_empty_legs')"
          v-else
        >
          <template #action>
            <q-btn
              color="jc-black"
              text-color="jc-yellow"
              :label="$t('searchAFlight')"
              :to="{ name: 'homepage' }"
            />
          </template>
        </base-banner-fallback>
      </div>
    </div>
    <base-page-scroller />
  </q-page>
</template>

<script>
import scrollTopMixin from 'mixins/scrollTopMixin'
import { Loading } from 'quasar'
import BaseBannerFallback from 'components/BaseBannerFallback'
import BaseTitle from 'components/BaseTitle'
import EmptyLegsInfiniteScroll from 'components/EmptyLegsInfiniteScroll'

export default {
  name: 'PageEmptyLegsList',
  mixins: [
    scrollTopMixin
  ],
  components: {
    BaseBannerFallback,
    BaseTitle,
    EmptyLegsInfiniteScroll
  },
  preFetch ({ store }) {
    Loading.show()
    let minFareEmptyLeg = store.dispatch('fetchItems', {
      url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=1&order[estimatedFare]=asc'
    })
      .then(r => {
        let value = r.data['hydra:member'].length > 0 ? r.data['hydra:member'][0] : null
        store.commit('mutate', {
          property: 'emptyLegs.minFareEmptyLeg',
          value: value
        })
      })

    let maxFareEmptyLeg = store.dispatch('fetchItems', {
      url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=1&order[estimatedFare]=desc'
    })
      .then(r => {
        let value = r.data['hydra:member'].length > 0 ? r.data['hydra:member'][0] : null
        store.commit('mutate', {
          property: 'emptyLegs.maxFareEmptyLeg',
          value: value
        })
      })

    let emptyLegs = store.dispatch('fetchItems', {
      url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=15',
      commits: {
        'emptyLegs.all': 'hydra:member',
        'emptyLegs.view': 'hydra:view',
        'emptyLegs.totalItems': 'hydra:totalItems'
      }
    })

    return Promise.all([minFareEmptyLeg, maxFareEmptyLeg, emptyLegs])
      .then(() => {
        Loading.hide()
      })
      .catch(() => {
        Loading.hide()
      })
  },
  meta () {
    return {
      title: this.$store.state.meta.title + ' | ' + this.$t('meta.empty_legs.title'),
      meta: {
        description: { name: 'description', content: this.$t('meta.empty_legs.description') }
      },
      script: {
        ldJson: {
          type: 'application/ld+json',
          innerHTML: this.structuredData
        }
      }
    }
  },
  data () {
    return {
      initialEmptyLegs: []
    }
  },
  computed: {
    legs () {
      return this.$store.state.emptyLegs.all
    },
    title () {
      return this.$t('title.empty_legs')
    },
    minFareEmptyLeg () {
      return this.$store.state.emptyLegs.minFareEmptyLeg
    },
    maxFareEmptyLeg () {
      return this.$store.state.emptyLegs.maxFareEmptyLeg
    },
    structuredData () {
      // https://stackoverflow.com/questions/32560914/position-property-required-for-itemlist-with-product-list-items
      let data = {
        '@context': 'http://schema.org',
        '@type': 'Flight',
        'description': 'Private Jet Empty Leg Flights. Charter a private jet at a great price',
        'offers': {
          '@type': 'AggregateOffer',
          'offerCount': this.$store.state.emptyLegs.totalItems
        },
        'url': this.$store.state.meta.remote_base_url + '/empty-legs'
      }

      if (this.minFareEmptyLeg) {
        data.offers.lowPrice = '$' + this.minFareEmptyLeg.estimatedFare
      }

      if (this.maxFareEmptyLeg) {
        data.offers.highPrice = '$' + this.maxFareEmptyLeg.estimatedFare
      }

      return JSON.stringify(data)
    }
  },
  created () {
    this.initialEmptyLegs = this.$store.state.emptyLegs.all
  }
}
</script>

<style>
</style>
