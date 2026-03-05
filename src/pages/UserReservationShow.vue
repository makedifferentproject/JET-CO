<template>
  <q-page>
    <div class="row justify-center">
      <div class="col-12 col-sm-11 col-md-10 col-lg-7 col-xl-5">
        <base-title
          icon="img:/statics/flight_details.svg"
          :title="$t('label.flight_details')"
          class="q-mb-lg q-mt-md"
        />
        <my-reservation-details
          :reservation="currentReservation"
        ></my-reservation-details>
      </div>
    </div>
  </q-page>
</template>

<script>
import BaseTitle from 'components/BaseTitle'
import MyReservationDetails from 'components/MyReservationDetails'
import { Notify } from 'quasar'
import { i18n } from 'boot/i18n'

export default {
  name: 'UserReservationShow',
  components: {
    BaseTitle,
    MyReservationDetails
  },
  computed: {
    currentReservation () {
      return this.$store.state.reservation.current
    }
  },
  preFetch ({ store, currentRoute, redirect }) {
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
    store.commit('mutate', {
      property: 'reservation.current',
      value: null
    })
    let url
    if (currentRoute.name === 'user_empty_leg_show') {
      url = '/api/empty_legs_reservations/' + currentRoute.params.id
    } else {
      url = '/api/reservations/' + currentRoute.params.id
    }
    return store.dispatch('fetchItem', {
      url: url,
      commit: {
        property: 'reservation.current'
      }
    })
      .then(r => {
        // console.log(r)
      })
      .catch(e => {
        redirect('/user/authenticate')
      })
  }
}
</script>

<style>
</style>
