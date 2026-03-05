<template>
  <my-reservation-ticket
    :company="ticket.ownedBy"
    :aircraft="ticket.aircraft"
    :status="ticket.status"
    :idReservation="ticket.id"
    :iriReservation="ticket['@id']"
    :typeFlight="typeFlight"
  />
</template>

<script>
import MyReservationTicket from 'components/MyReservationTicket'
export default {
  name: 'MyReservationListItemEmptyLegTicket',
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
