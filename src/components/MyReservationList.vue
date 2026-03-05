<template>
  <div>
    <transition-group
      appear
      enter-active-class="animated fadeInUp"
      leave-active-class="animated fadeOut"
    >
      <my-reservation-list-item
        v-for="reservation in reservations"
        :key="reservation['@id']"
        :reservation="reservation"
      ></my-reservation-list-item>
    </transition-group>
  </div>
</template>

<script>
import MyReservationListItem from 'components/MyReservationListItem'

export default {
  name: 'MyReservationList',
  components: {
    MyReservationListItem
  },
  props: {
    reservations: {
      type: Array
    }
  }
}
</script>

<style>
</style>
