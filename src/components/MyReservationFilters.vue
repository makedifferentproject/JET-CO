<template>
  <div class="my-reservations-filters">
    <q-btn
      rounded
      size="0.7rem"
      :label="$t('all')"
      class="all-quotes-filter q-mx-xs"
      :color="currentFilter === null ? 'jc-black' : 'white'"
      :text-color="currentFilter === null ? 'white' : 'jc-black'"
      @click="setActiveFilter(null)"
    />
    <q-btn
      rounded
      size="0.7rem"
      :label="$t('reservationStatus.Confirmed')"
      class="confirmed-quotes-filter q-mx-xs"
      :color="currentFilter === 'Confirmed' ? 'jc-black' : 'white'"
      :text-color="currentFilter === 'Confirmed' ? 'white' : 'jc-black'"
      @click="setActiveFilter('Confirmed')"
    />
  </div>
</template>

<script>
export default {
  name: 'MyReservationFilters',
  computed: {
    currentFilter () {
      return this.$store.state.reservation.currentFilter
    }
  },
  methods: {
    setActiveFilter (value) {
      this.$store.commit('mutate', {
        property: 'reservation.currentFilter',
        value: value
      }, {
        root: true
      })
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.my-reservations-filters
  text-align center

  .q-btn
    margin 0 5px

  @media screen and (min-width: $breakpoint-sm)
    position absolute
    right 0
    top 20px
</style>
