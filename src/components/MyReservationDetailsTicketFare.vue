<template>
<base-leg-price :isEstimatedPrice="isEstimatedPrice" :price="price"></base-leg-price>
</template>

<script>
export default {
  name: 'MyReservationDetailsTicketFare',
  props: {
    reservation: {
      type: Object,
      required: true
    }
  },
  computed: {
    isEstimatedPrice () {
      if (this.reservation.typeFlight !== 'empty_legs' && !this.reservation.realFare) {
        return true
      }
      return false
    },
    price () {
      if (this.reservation.typeFlight === 'empty_legs') {
        return this.reservation.legs[0].emptyLeg.estimatedFare
      } else {
        return this.reservation.realFare ? this.reservation.realFare : this.reservation.estimatedFare
      }
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-price
  @media screen and (min-width: $breakpoint-sm)
    font-size 1.2rem
</style>
