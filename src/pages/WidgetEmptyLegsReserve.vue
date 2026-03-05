<template>
  <q-page padding>
    <h1 class="text-h5 text-center">
      {{ $t("title.empty_leg_reservation") }}
    </h1>
    <div class="row justify-center">
      <div class="col-12 col-sm-8 col-md-6 col-lg-4">
        <div class="col-12 col-md-6">
          <empty-legs-reservation-stepper
            :reservation="reservation"
            :back-link-step-two="backLinkStepTwo"
            @reserved="onReserved"
          />
        </div>
      </div>
    </div>
  </q-page>
</template>

<script>
import { Loading } from 'quasar'
import EmptyLegsReservationStepper from 'components/EmptyLegsReservationStepper'

export default {
  name: 'PageWidgetEmptyLegsReserve',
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

        return store.dispatch('fetchItem', {
          url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=1&id=' + currentRoute.params.empty_leg

        })
      })
      .then((r) => {
        let iframeAuthorization = store.state.iframeAuthorization.current
        if (r.data['hydra:member'].length > 0 && iframeAuthorization.company['@id'] === r.data['hydra:member'][0].ownedBy['@id']) {
          store.commit('mutate', {
            property: 'emptyLegs.order',
            value: {
              note: null,
              reservationLeg: {
                emptyLeg: r.data['hydra:member'][0],
                dateLeg: null,
                numPassengers: 1
              }
            }
          })
          store.commit('mutate', {
            property: 'flightSearch.currentStep',
            value: 2
          })
          Loading.hide()
        } else {
          Loading.hide()
          ssrContext.res.redirect(`/embed/empty-legs/${store.state.iframeAuthorization.current.uuid}/1`)
        }
      })
      .catch(e => {
        Loading.hide()
        ssrContext.res.redirect(`/embed/empty-legs/${store.state.iframeAuthorization.current.uuid}/1`)
      })
  },
  components: {
    EmptyLegsReservationStepper
  },
  computed: {
    reservation () {
      return this.$store.state.emptyLegs.order
    },
    backLinkStepTwo () {
      return {
        name: 'widget_empty_legs',
        params: {
          id: this.$store.state.iframeAuthorization.current.uuid
        }
      }
    }
  },
  methods: {
    onReserved () {
      this.$router.push({ name: 'widget_empty_legs', params: { id: this.$store.state.iframeAuthorization.current.uuid } })
    }
  }
}
</script>
