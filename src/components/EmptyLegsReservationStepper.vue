<template>
  <reservation-stepper
    :titleStepOne="$t('actions.select_an_empty_leg')"
    :backLinkStepTwo="backLinkStepTwo"
    @submitStepTwo="onSubmitStepTwo"
    @submitStepThree="onSubmitStepThree"
  >
    <template v-slot:form-step-two>
      <empty-legs-reservation-step-two
        :reservation="reservation"
        v-if="reservation"
      ></empty-legs-reservation-step-two>
    </template>
  </reservation-stepper>
</template>

<script>
import axios from 'axios'
import EmptyLegsReservationStepTwo from 'components/EmptyLegsReservationStepTwo'
import ReservationStepper from 'components/ReservationStepper'

export default {
  name: 'EmptyLegsReservationStepper',
  components: {
    EmptyLegsReservationStepTwo,
    ReservationStepper
  },
  props: {
    backLinkStepTwo: {
      type: [String, Object],
      default: function () {
        return { name: 'empty_legs' }
      }
    }
  },
  computed: {
    reservation () {
      return this.$store.state.emptyLegs.order
    },
    payload () {
      return {
        note: this.reservation.note,
        reservationLeg: {
          dateLeg: this.reservation.reservationLeg.dateLeg,
          emptyLeg: this.reservation.reservationLeg.emptyLeg['@id'],
          numPassengers: this.reservation.reservationLeg.numPassengers
        }
      }
    }
  },
  methods: {
    sendReservation (token) {
      if (!token) {
        token = this.$store.state.user.details.token
      }
      // console.log('send reservation')
      // console.log(this.payload)
      this.$q.loading.show()
      let instance = axios.create()
      instance.post(process.env.API_URL + '/api/empty_legs_reservations', this.payload, {
        headers: {
          'Authorization': 'Bearer ' + token
        }
      })
        .then((r) => {
          this.$q.notify({
            message: this.$t('notify.reservation_request_sent')
          })
          this.afterValidation()
        })
        .catch(e => {
          // console.log(e)
          if (e.status === 400 && (e.data.violations[0].message === 'this_client_already_made_a_request_for_this_empty_leg' || e.data.violations[0].message === 'empty_leg_booked_by_someone_else')) {
            this.$q.notify({
              message: this.$t('validators.' + e.data.violations[0].message),
              color: 'warning',
              icon: 'warning',
              textColor: 'black',
              actions: [{ icon: 'close', color: 'white' }]
            })
          } else {
            this.$bus.emit('notifyError')
          }

          this.afterValidation()
        })
    },
    afterValidation () {
      this.$store.commit('mutate', {
        property: 'emptyLegs.order',
        value: null
      })
      this.$store.commit('mutate', {
        property: 'flightSearch.currentStep',
        value: 2
      }, {
        root: true
      })
      this.$q.loading.hide()

      this.$emit('reserved')
    },
    onSubmitStepTwo () {
      // console.log('step 2')
      this.$store.commit('mutate', {
        property: 'emptyLegs.errors',
        value: false
      }, {
        root: true
      })

      this.$bus.emit('validate_fields', {
        property: 'emptyLegs.errors',
        refs: ['dateInput', 'timeInput']
      })

      if (this.$store.state.emptyLegs.errors) {
        // console.log('invalid')
      } else {
        // console.log('valid')
        if (this.$store.getters['user/isAuthenticated']) {
          // console.log('sending reservation')
          this.sendReservation()
        } else {
          // console.log('increment step')
          this.$store.commit('flightSearch/incrementCurrentStep')
        }
      }
      // this.$emit('nextStep')
    },
    onSubmitStepThree (token) {
      // console.log('step 3 done', token)
      this.sendReservation(token)
    }
  }
}
</script>

<style>
</style>
