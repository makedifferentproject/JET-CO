<template>
  <div class="row q-gutter-sm no-wrap q-px-sm q-py-sm col-12 col-md-6">
    <div>
      <q-icon :name="start ? 'flight_takeoff' : 'flight_land'" size="1.2rem" />
    </div>
    <div>
      <div>{{ airport.name }}</div>
      <div class="text-grey-7 text-uppercase text-caption">{{ subtitle }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MyFavoriteItemLegAirport',
  props: {
    airport: {
      type: Object,
      required: true
    },
    start: {
      type: Boolean,
      default () {
        return true
      }
    }
  },
  computed: {
    subtitle () {
      let str = this.airport.cityName
      if (str.length > 0) {
        str += ' - '
      }
      return str + this.$transFromApi(this.airport.country, 'name')
    }
  }
}
</script>

<style>
</style>
