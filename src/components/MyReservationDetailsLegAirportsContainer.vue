<template>
  <div class="row items-center q-my-sm">
    <my-reservation-airport
      class="q-mt-none q-ml-none col-5 col-md-auto"
      :airport="leg.airportStart"
      hasIcon
      start
    />
    <div class="jc-separator q-mt-none q-mx-sm col-1"></div>
    <my-reservation-airport
      class="q-mt-none q-ml-none  col-5"
      :airport="leg.airportArrival"
      hasIcon
    />
  </div>
</template>

<script>
import MyReservationAirport from 'components/MyReservationAirport'
export default {
  name: 'MyReservationDetailsLegAirportsContainer',
  props: {
    leg: {
      type: Object,
      required: true
    }
  },
  components: {
    MyReservationAirport
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-separator {
  height: 40px;
  width: 2px;
  background: $jc-yellow;
}
</style>
