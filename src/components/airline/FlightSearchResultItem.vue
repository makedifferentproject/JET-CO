<template>
  <!-- :fallbackImageName="fallbackImageName"
  :aircraft="aircraftResult.aircraft"
  :company="aircraftResult.aircraft.ownedBy"
  :price="price"
  :localizedDurations="aircraftResult.localizedLegDurations"
  isEstimatedPrice
  :hasStops="aircraftResult.doesOneLegHaveStop"
  :estimatedCarbonFare="aircraftResult.estimatedCarbonFare" -->
  <base-leg
    :company="aircraftResult.ownedBy"
    :price="aircraftResult.fare"
    :priceGroup="aircraftResult.fareGroupCompany"
    :duration="aircraftResult.flightDuration"
    :passengers="passengers"
    :category="category"
    :picture="picture"
    :flightNumber="aircraftResult.flightNumber"
    :type="aircraftResult.type"
    :localizedDurations="aircraftResult.localizedLegDurations"
    :isEstimatedPrice="false"
    :hasStops="false"
    :resultData="aircraftResult"
  >
    <q-btn
      :size="$q.screen.lt.sm ? 'sm' : 'md'"
      :ripple="true"
      color="primary"
      text-color="black"
      :label="$t('label.more_info')"
      class="booking-btn-circle"
      :to="{
          name: 'airline_show',
          params: {
            slug: slug(category+'-'+aircraftResult.airportStart.cityName+'-'+aircraftResult.airportArrival.cityName),
            id: aircraftResult.id
          }
        }"
    />

  </base-leg>
</template>

<script>

import BaseLeg from 'components/airline/BaseLeg.vue'

export default {
  name: 'FlightSearchResultItem',
  components: {
    BaseLeg
  },
  props: {
    aircraftResult: {
      type: Object,
      required: true
    },
    texts: {
      type: Object
    }
  },
  computed: {
    fallbackImageName () {
      return this.$store.state.flightSearch.lastSearch.typeAircraft + '.jpg'
    },
    passengers () {
      return this.aircraftResult.minPassengers + ' - ' + this.aircraftResult.maxPassengers
    },
    category () {
      if (this.aircraftResult.airlineCategory) {
        return this.aircraftResult.airlineCategory.name
      }
      return ''
    },
    picture () {
      if (this.aircraftResult.bannerPicture) {
        return this.aircraftResult.bannerPicture.imageName
      }
      if (this.aircraftResult.pictures.length > 0) {
        return 'sm/' + this.aircraftResult.pictures[0].imageName
      }
      return ''
    }
  },
  methods: {
    slug (str) {
      return str.toLowerCase()
      .normalize('NFKD')
      .replace(/[a-z]{1}[\'’]/g,'')
      .replace(/[^a-z0-9\s-]/g, '')
      .split(' ').join('-')
    }
  }
}
</script>
<style lang="stylus" scoped>@require '../../css/app.styl';

  .booking-btn-circle {
    border-radius: 20px;
    padding:0 1rem;
    width:100%;
  }

</style>
