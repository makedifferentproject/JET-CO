<template>
  <div
    class="jc-leg full-width row q-px-xs q-py-sm q-col-gutter-sm items-center justify-between"
  >
    <div
      class="q-mt-none q-pt-none q-ml-none col-12 col-md-auto row justify-center"
    >
      <q-btn
        color="jc-yellow"
        text-color="jc-black"
        rounded
        :label="`${$t('leg', 1)} ${index}`"
        class="q-my-xs no-pointer-events"
        unelevated
      />
    </div>

    <my-reservation-details-leg-airports-container
      :leg="leg"
      class="q-mt-none q-ml-none q-pt-none q-px-xs col-12 col-md-4 row justify-center"
    ></my-reservation-details-leg-airports-container>

    <my-reservation-details-leg-dates
      class="q-ml-none q-pl-none q-pt-none q-mt-none col-12 col-md-6"
      :dateArrival="leg.dateLegArrivalTranslated[$i18n.locale]"
      :dateDeparture="leg.dateLegTranslated[$i18n.locale]"
      :localizedDuration="leg.localizedDuration"
    ></my-reservation-details-leg-dates>
  </div>
</template>

<script>
import MyReservationDetailsLegAirportsContainer from './MyReservationDetailsLegAirportsContainer'
import MyReservationDetailsLegDates from './MyReservationDetailsLegDates'

export default {
  name: 'MyReservationDetailsLeg',
  components: {
    MyReservationDetailsLegAirportsContainer,
    MyReservationDetailsLegDates
  },
  props: {
    index: {
      type: Number,
      required: true
    },
    leg: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-leg
  border 1px dashed black
  border-radius 15px
  max-width 950px
</style>
