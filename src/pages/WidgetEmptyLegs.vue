<template>
  <q-page class="q-px-sm q-pb-sm">
    <widget-tabs
      tab="empty-legs"
      :has-live-quote-authorization="hasLiveQuoteAuthorization"
      :has-empty-leg-authorization="hasEmptyLegAuthorization"
      style="max-width:600px"
      class="q-mb-md q-mx-auto"
    />
    <div class="row justify-center">
      <q-infinite-scroll
        v-if="legs.length > 0"
        @load="onLoad"
        ref="infiniteScroll"
        :legs="legs"
        class="col-12 col-md-10 col-lg-8"
      >

        <empty-leg
          :leg="leg"
          v-for="leg in legs"
          :key="leg.id"
          class="q-mb-md"
          @reserve="$router.push({name: 'widget_empty_legs_reserve', params: {id: iframeAuthorization.uuid, empty_leg: $event}})"
        > </empty-leg>

        <template v-slot:loading>
          <div class="row justify-center q-my-md">
            <q-spinner-dots
              color="black"
              size="40px"
            ></q-spinner-dots>
          </div>
        </template>
      </q-infinite-scroll>
      <base-banner-fallback
        :label="$t('label.no_empty_legs')"
        class="full-width text-center"
        v-else
      />
    </div>
    <widget-powered-by class="q-mt-md" />
  </q-page>
</template>

<script>
import scrollTopMixin from 'mixins/scrollTopMixin'
import { Loading } from 'quasar'

import EmptyLeg from 'components/EmptyLeg'
import WidgetPoweredBy from 'components/WidgetPoweredBy'
import WidgetTabs from 'components/WidgetTabs'

export default {
  name: 'PageWidgetEmptyLegs',
  preFetch ({ store, currentRoute, redirect, ssrContext }) {
    Loading.show()

    return store.dispatch('fetchItem', {
      url: '/api/iframe_authorizations/' + currentRoute.params.id
    })
      .then((r) => {
        store.commit('mutate', {
          property: 'iframeAuthorization.current',
          value: r.data
        })

        return store.dispatch('fetchItems', {
          url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=15&aircraft.ownedBy.id=' + r.data.company.id,
          commits: {
            'emptyLegs.all': 'hydra:member',
            'emptyLegs.view': 'hydra:view',
            'emptyLegs.totalItems': 'hydra:totalItems'
          }
        })
      })
      .then(() => {
        Loading.hide()
      })
      .catch(e => {
        Loading.hide()
        ssrContext.res.redirect(`/`)
      })
  },
  mixins: [
    scrollTopMixin
  ],
  components: {
    EmptyLeg,
    WidgetPoweredBy,
    WidgetTabs
  },
  computed: {
    legs () {
      return this.$store.state.emptyLegs.all
    },
    iframeAuthorization () {
      return this.$store.state.iframeAuthorization.current
    },
    hasLiveQuoteAuthorization () {
      return this.iframeAuthorization.types.indexOf('live-quote') !== -1
    },
    hasEmptyLegAuthorization () {
      return this.iframeAuthorization.types.indexOf('empty-legs') !== -1
    }
  },
  methods: {
    onLoad (index, done) {
      if (index >= 1) {
        if (this.$store.state.emptyLegs.view['hydra:next']) {
          this.$store.dispatch('fetchItems', {
            url: this.$store.state.emptyLegs.view['hydra:next'],
            commits: {
              'emptyLegs.view': 'hydra:view'
            }
          })
            .then(r => {
              this.$store.commit('pushDataInArray', {
                arrayProperty: 'emptyLegs.all',
                data: r.data['hydra:member']
              })
              done()
            })
            .catch(() => { })
        } else {
          this.$refs.infiniteScroll.stop()
        }
      }
    }
  }
}
</script>
