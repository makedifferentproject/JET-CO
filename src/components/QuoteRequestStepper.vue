<template>
  <reservation-stepper
    :titleStepOne="$t('actions.select_aircrafts')"
    :backLinkStepTwo="$store.state.flightSearch.lastUrlSearch"
    @submitStepTwo="onSubmitStepTwo"
    @submitStepThree="onSubmitStepThree"
  >
    <template v-slot:form-step-two>
      <div class="q-mb-md">
        <p>{{ $t("label.additional_cost") }}</p>
        <q-input
          v-model="note"
          filled
          type="textarea"
          color="black"
          :label="$t('label.note')"
        />
      </div>
    </template>
  </reservation-stepper>
</template>

<script>
import axios from 'axios'
import ReservationStepper from 'components/ReservationStepper'

export default {
  name: 'QuoteRequestStepper',
  components: {
    ReservationStepper
  },
  data () {
    return {
      sentRequests: 0,
      failedRequests: 0
    }
  },
  computed: {
    note: {
      get () {
        return this.$store.state.flightSearch.note
      },
      set (value) {
        this.$store.commit('mutate', {
          property: 'flightSearch.note',
          value: value
        })
      }
    }
  },
  methods: {
    onSubmitStepTwo () {
      if (this.$store.getters['user/isAuthenticated']) {
        this.send()
      } else {
        this.$store.commit('flightSearch/incrementCurrentStep')
      }
    },
    onSubmitStepThree (token) {
      this.send(token)
    },
    send (token) {
      this.$q.loading.show()
      this.sendQuoteRequests(token)
    },
    sendSuccessRequestNotification () {
      if (this.sentRequests > 0) {
        this.$q.notify({
          message: this.$t('quote_requests.sent', this.sentRequests, {
            count: this.sentRequests
          }),
          timeout: 0,
          actions: [{
            icon: 'close',
            color: 'white'
          }]
        })
      }
    },
    sendFailedRequestNotification () {
      if (this.failedRequests > 0) {
        this.$q.notify({
          message: this.$t('quote_requests.not_sent', this.failedRequests, {
            count: this.failedRequests
          }),
          timeout: 0,
          type: 'warning',
          actions: [{
            icon: 'close',
            color: 'white'
          }]
        })
      }
    },
    resetCounters () {
      this.sentRequests = 0
      this.failedRequests = 0
    },
    sendQuoteRequests (token) {
      if (!token) {
        token = this.$store.state.user.details.token
      }
      let instance = axios.create()

      let quoteRequests = this.$store.getters['flightSearch/getQuoteRequests']
      // console.log('quote requests', quoteRequests)
      let promises = []
      for (let i = 0; i < quoteRequests.length; i++) {
        let promise = new Promise((resolve, reject) => {
          return instance.post(process.env.API_URL + '/api/reservations', quoteRequests[i], {
            headers: {
              'Authorization': 'Bearer ' + token
            }
          })
            .then(r => {
              resolve(r)
            })
            .catch(e => {
              if (e.response.status === 400) {
                // console.log(e.response)
                resolve(e.response)
              } else {
                // console.log(e.response)
                reject(e)
              }
            })
        })
        promises.push(promise)
      }

      return Promise.all(promises)
        .then(r => {
          // console.log(r)
          for (let i = 0; i < r.length; i++) {
            if (r[i].status === 201) {
              this.sentRequests++
            } else {
              this.failedRequests++
            }
          }

          this.sendSuccessRequestNotification()
          this.sendFailedRequestNotification()
          this.resetCounters()
        })
        .then(() => {
          let id = this.$store.state.flightSearch.lastSearch['@id']
          return instance.put(process.env.API_URL + `${id}/tag`, {}, {
            headers: {
              'Authorization': 'Bearer ' + token
            }
          })
        })
        .then(() => {
          let id = this.$store.state.flightSearch.lastSearch['@id']
          return instance.post(process.env.API_URL + `${id}/notify`, {}, {
            headers: {
              'Authorization': 'Bearer ' + token
            }
          })
        })
        .then(() => {
          // console.log('reset search')
          return this.$store.dispatch('flightSearch/resetStore')
        })
        .then(() => {
          this.$q.loading.hide()
          this.$emit('done')
        })
        .catch(e => {
          // console.log('test', e.response)
          this.$q.notify({
            message: this.$t('an_error_occured'),
            type: 'warning',
            actions: [{
              icon: 'close',
              color: 'white'
            }]
          })

          this.$router.push({
            name: 'homepage'
          })
          this.$q.loading.hide()
        })
    }
  }
}
</script>

<style>
</style>
