<template>
  <my-reservation-ticket
    :company="ticket.aircraft.ownedBy"
    :aircraft="ticket.aircraft"
    :status="ticket.status"
    :price="ticket.realFare"
    :idReservation="ticket.id"
    :iriReservation="ticket['@id']"
    :typeFlight="typeFlight"
  />
</template>

<script>
import MyReservationTicket from 'components/MyReservationTicket'
export default {
  name: 'MyReservationListItemClassicTicket',
  props: {
    ticket: {
      type: Object,
      required: true
    },
    typeFlight: {
      type: String,
      required: true
    }
  },
  components: {
    MyReservationTicket
  }
}
</script>

<style>
</style>
