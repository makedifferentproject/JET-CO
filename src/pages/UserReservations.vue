<template>
  <q-page>
    <div class="row justify-center">
      <div class="col-12 col-md-9 col-lg-7 col-xl-5 relative-position">
        <base-title
          icon="img:/statics/reservation.svg"
          :title="$t('myReservations')"
          class="q-mb-lg q-mt-md"
        />

        <div v-if="allReservations.length > 0">
          <my-reservation-filters></my-reservation-filters>
          <my-reservation-list :reservations="reservations"></my-reservation-list>
        </div>
        <base-banner-fallback
          v-else
          :label="$t('label.no_reservations')"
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
  </q-page>
</template>

<script>
import BaseBannerFallback from 'components/BaseBannerFallback'
import BaseTitle from 'components/BaseTitle'
import MyReservationFilters from 'components/MyReservationFilters'
import MyReservationList from 'components/MyReservationList'
import { Notify } from 'quasar'
import { i18n } from 'boot/i18n'

export default {
  name: 'PageUserReservations',
  components: {
    BaseBannerFallback,
    BaseTitle,
    MyReservationFilters,
    MyReservationList
  },
  computed: {
    title () {
      return this.$t('myReservations')
    },
    allReservations () {
      return this.$store.getters['reservation/getAllReservations']
    },
    reservations () {
      return this.$store.getters['reservation/getFilteredReservations']
    }
  },
  preFetch ({ store, redirect, currentRoute }) {
    if (!store.getters['user/isAuthenticated']) {
      store.commit('mutate', {
        property: 'routePending',
        value: currentRoute
      })
      Notify.create({
        message: i18n.t('notify.you_must_be_authenticated')
      })
      redirect('/user/authenticate')
    }
    let classics = store.dispatch('fetchItems', {
      url: '/api/flight_searches?pagination=false&order[id]=desc&reservations[exists]=true',
      commits: {
        'reservation.classics': 'hydra:member'
      }
    })

    let emptyLegs = store.dispatch('fetchItems', {
      url: '/api/empty_legs_reservations?pagination=false',
      commits: {
        'reservation.emptyLegs': 'hydra:member'
      }
    })
    return Promise.all([classics, emptyLegs])
  },
  meta () {
    return {
      title: this.title + this.$store.getters['meta/appendedTitle']
    }
  }
}
</script>
