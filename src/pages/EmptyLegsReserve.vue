<template>
  <q-page padding>
    <!-- content -->
    <h1 class="text-h5 text-center">
      {{ $t("title.empty_leg_reservation") }}
    </h1>
    <div class="row justify-center">
      <div class="col-12 col-sm-8 col-md-6 col-lg-4">
        <div class="col-12 col-md-6">
          <empty-legs-reservation-stepper
            :reservation="reservation"
            @reserved="onReserved"
          ></empty-legs-reservation-stepper>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script>
import EmptyLegsReservationStepper from 'components/EmptyLegsReservationStepper'
import { getCurrentInstance } from 'vue'
import { useStore } from 'vuex'
import { useMeta } from 'quasar'

export default {
  name: 'PageEmptyLegsReserve',
  preFetch ({ store, redirect, currentRoute }) {
    return store.dispatch('fetchItem', {
      url: '/api/empty_legs?endReservationDate[after]=now&reserved=false&itemsPerPage=1&id=' + currentRoute.params.id

    })
      .then(r => {
        if (r.data['hydra:member'].length > 0) {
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
        } else {
          redirect('/empty-legs')
        }
      })
      .catch(() => {
        redirect('/empty-legs')
      })
  },
  components: {
    EmptyLegsReservationStepper
  },
  computed: {
    reservation () {
      return this.$store.state.emptyLegs.order
    }
  },
  setup(){
    const $store = useStore()
    const {proxy} = getCurrentInstance()

    useMeta(()=>{
      return {
        title: proxy.$t('title.empty_leg_reservation') + $store.getters['meta/appendedTitle']
      }
    })
  },
  // meta () {
  //   return {
  //     title: this.$t('title.empty_leg_reservation') + this.$store.getters['meta/appendedTitle']
  //   }
  // },
  methods: {
    onReserved () {
      if (this.$store.getters['user/isAuthenticated']) {
        this.$router.push({ name: 'user_reservations' })
      } else {
        this.$router.push({ name: 'homepage' })
      }
    }
  }
}
</script>

<style>
</style>
