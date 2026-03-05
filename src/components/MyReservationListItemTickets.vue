<template>
  <div>
    <transition-group
      appear
      enter-active-class="animated fadeInUp"
      leave-active-class="animated fadeOut"
    >
      <div
        v-for="ticket in tickets"
        :key="ticket['@id']"
        class="q-mb-sm"
      >
        <component
          :ticket="ticket"
          :is="reservation.typeFlight === 'empty_legs' ? 'MyReservationListItemEmptyLegTicket': 'MyReservationListItemClassicTicket'"
          :typeFlight="reservation.typeFlight"
        ></component>
      </div>
    </transition-group>
  </div>
</template>

<script>
import MyReservationListItemClassicTicket from 'components/MyReservationListItemClassicTicket'
import MyReservationListItemEmptyLegTicket from 'components/MyReservationListItemEmptyLegTicket'
export default {
  name: 'MyReservationListItemTickets',
  components: {
    MyReservationListItemClassicTicket,
    MyReservationListItemEmptyLegTicket
  },
  props: {
    reservation: {
      type: Object,
      required: true
    }
  },
  computed: {
    tickets () {
      if (this.reservation.typeFlight === 'empty_legs') {
        return [this.reservation]
      } else {
        if (this.$store.state.reservation.currentFilter) {
          return this.reservation.reservations.filter(r => r.status === this.$store.state.reservation.currentFilter)
        } else {
          return this.reservation.reservations
        }
      }
    }
  }
}
</script>

<style>
</style>
