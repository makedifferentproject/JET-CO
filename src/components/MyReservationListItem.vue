<template>
  <div class="jc-reservation-list-item q-px-md">
    <my-reservation-list-item-header :reservation="reservation" class="q-pb-md"></my-reservation-list-item-header>
    <my-reservation-list-item-tickets :reservation="reservation"></my-reservation-list-item-tickets>
  </div>
</template>

<script>
import MyReservationListItemTickets from 'components/MyReservationListItemTickets'
import MyReservationListItemHeader from 'components/MyReservationListItemHeader'

export default {
  name: 'MyReservationListItem',
  components: {
    MyReservationListItemTickets,
    MyReservationListItemHeader
  },
  props: {
    reservation: {
      type: Object,
      required: true
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.jc-reservation-list-item
  padding-top 60px
  margin-top 40px
  border-top 1px solid #ccc
</style>
