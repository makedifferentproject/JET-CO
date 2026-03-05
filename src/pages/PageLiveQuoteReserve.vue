<template>
  <q-page padding>
    <!-- content -->
    <div class="row justify-center">
      <div class="col-12 col-sm-8 col-md-6 col-lg-4">
        <h1 class="text-h5 text-center">{{ title }}</h1>
        <quote-request-stepper @done="$router.push({name: 'homepage'})" />
      </div>
    </div>
  </q-page>
</template>

<script>
import QuoteRequestStepper from 'components/QuoteRequestStepper'

export default {
  name: 'PageLiveQuoteReserve',
  components: {
    QuoteRequestStepper
  },
  preFetch ({ store, redirect }) {
    if (!store.getters['flightSearch/getRequestedAircraftResults'].length > 0) {
      redirect('/')
    }
  },
  meta () {
    return {
      title: this.title + this.$store.getters['meta/appendedTitle']
    }
  },
  computed: {
    requestedAircrafts () {
      return this.$store.getters['flightSearch/getRequestedAircraftResults']
    },
    title () {
      return this.$t('actions.specify_your_request')
    }
  }
}
</script>

<style>
</style>
