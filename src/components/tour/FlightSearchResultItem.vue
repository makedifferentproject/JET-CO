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
    :title="aircraftResult.title"
    :price="aircraftResult.fare"
    :pricingType="aircraftResult.pricingType"
    :duration="aircraftResult.flightDuration.toString()"
    :totalDuration="aircraftResult.totalDuration"
    :passengers="passengers"
    :maxPassengers="aircraftResult.maxPassengers"
    :category="category"
    :picture="picture"
    :type="aircraftResult.type"
    :localizedDurations="aircraftResult.localizedLegDurations"
    :isEstimatedPrice="false"
    :hasStops="false"
    :resultData="aircraftResult"
  >
    <!-- <template> -->
      <!-- <flight-search-result-booking-btn
        :tourLink="aircraftResult.tourLink"
        :ownerWebsite="aircraftResult.ownedBy.websiteUrl"
        :text="texts.redirection"
      ></flight-search-result-booking-btn> -->
      <q-btn
        :size="$q.screen.lt.sm ? 'sm' : 'md'"
        :ripple="true"
        color="primary"
        text-color="black"
        :label="$t('label.more_info')"
        class="booking-btn-circle "
        :to="{
            name: 'tour_show',
            params: {
              slug: slug(aircraftResult.title),
              id: aircraftResult.id
            }
          }"
      />
    <!-- </template> -->
  </base-leg>
</template>

<script>
// import FlightSearchResultBookingBtn from 'components/tour/FlightSearchResultBookingBtn'
import BaseLeg from 'components/tour/BaseLeg.vue'

export default {
  name: 'FlightSearchResultItem',
  components: {
    // FlightSearchResultBookingBtn,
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
      if (this.aircraftResult.tourCategory) {
        return this.aircraftResult.tourCategory.name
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
