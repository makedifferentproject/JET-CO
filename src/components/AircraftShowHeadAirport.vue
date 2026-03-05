<template>
  <div class="flex q-gutter-x-md items-center no-wrap">
    <q-icon name="img:/statics/airport-icon.svg" class="icon" />

    <div>
      <div class="text-weight-bold">{{ airport.name }}</div>
      <div class="text-weight-bold">
        {{ codes }}
      </div>
      <div>
        {{ location }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AircraftShowHeadAirport',
  props: {
    airport: {
      type: Object,
      required: true
    }
  },
  computed: {
    codes () {
      if (this.airport.iataCode && this.airport.icaoCode) {
        return this.airport.iataCode + ' - ' + this.airport.icaoCode
      }

      return this.airport.iataCode ? this.airport.iataCode : this.airport.icaoCode
    },
    location () {
      if (this.airport.cityName) {
        return this.airport.cityName + ' - ' + this.$transFromApi(this.airport.country, 'name')
      }
      return this.$transFromApi(this.airport.country, 'name')
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.icon
  font-size 53px
</style>
