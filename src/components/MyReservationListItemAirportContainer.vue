<template>
  <div class="row no-wrap q-gutter-md jc-container">
    <my-reservation-airport
      :airport="leg.airportStart"
      class="col-shrink"
    />
    <div class="self-center col-shrink">
      <q-img
        src="/statics/arrow_route_forward.svg"
        class="jc-img"
      />
    </div>
    <my-reservation-airport
      class="col-5"
      :airport="leg.airportArrival"
    />
  </div>
</template>

<script>
import MyReservationAirport from 'components/MyReservationAirport'
export default {
  name: 'MyReservationListItemAirportContainer',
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
.jc-img {
  width: 35px;

  @media screen and (max-width: $breakpoint-xs) {
    width: 20px;
  }
}
</style>
