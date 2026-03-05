<template>
  <q-page padding>
    <!-- content -->
    <div class="row justify-center">
      <div class="col-12 col-sm-8 col-md-6 col-lg-4">
        <h1 class="text-h5 text-center">{{ title }}</h1>
        <quote-request-stepper @done="$router.push({name: 'widget_live_quote', params: {id: $route.params.id}})" />
      </div>
    </div>
  </q-page>
</template>

<script>
import QuoteRequestStepper from 'components/QuoteRequestStepper'

export default {
  name: 'PageWidgetLiveQuoteReserve',
  components: {
    QuoteRequestStepper
  },
  preFetch ({ store, redirect, ssrContext, currentRoute }) {
    if (!store.getters['flightSearch/getRequestedAircraftResults'].length > 0) {
      ssrContext.res.redirect(`/embed/live-quote/${currentRoute.params.id}/1`)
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
