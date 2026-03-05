<template>
  <div style="max-width:100%" class="row no-wrap">
    <div v-if="hasIcon" class="shrink q-mt-xs q-mr-xs">
      <q-icon :name="start ? 'flight_takeoff' : 'flight_land'" size="1.2rem" />
    </div>
    <div style="max-width:100%">
      <div class="jc-code text-h6 text-uppercase">{{ code }}</div>
      <div v-if="airport.cityName" class="jc-city text-caption ellipsis">
        {{ airport.cityName }}
      </div>
      <div class="jc-country text-uppercase text-grey-14 text-caption ellipsis">
        {{ $transFromApi(airport.country,"name") }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BaseMyReservationAirport',
  props: {
    airport: {
      type: Object,
      required: true
    },
    hasIcon: {
      type: Boolean,
      default () {
        return false
      }
    },
    start: {
      type: Boolean,
      default () {
        return false
      }
    }
  },
  computed: {
    code () {
      return this.airport.iataCode.length > 0 ? this.airport.iataCode : this.airport.icaoCode
    }
  },
  mounted () {
    // // console.log(this.airport)
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-code
  line-height 1.6rem
  font-weight 700

.jc-city, .jc-country
  line-height 1rem
</style>
