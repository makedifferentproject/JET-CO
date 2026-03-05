<template>
  <my-reservation-ticket-status
    :status="reservation.status"
    :price="
      reservation.typeFlight !== 'empty_legs' ? reservation.realFare : null
    "
    :iriReservation="reservation['@id']"
    @statusChanged="editStatus($event)"
  />
</template>

<script>
import MyReservationTicketStatus from 'components/MyReservationTicketStatus'
export default {
  name: 'MyReservationDetailsTicketStatus',
  props: {
    reservation: {
      type: Object,
      required: true
    }
  },
  components: {
    MyReservationTicketStatus
  },
  methods: {
    editStatus (s) {
      // console.log('status', s)
      let { status, ...payload } = Object.assign({}, this.reservation)
      this.$store.commit('mutate', {
        property: 'reservation.current',
        value: {
          ...payload,
          status: s
        }
      })
    }
  }
}
</script>
