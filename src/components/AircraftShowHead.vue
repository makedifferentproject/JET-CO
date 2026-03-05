<template>
  <show-header-wrapper
    :title="aircraft.model.modelFullName"
    :company="aircraft.ownedBy"
    :img-src="aircraft.bannerPicture ? $store.state.baseAssetUrl + aircraft.bannerPicture.imageName : null"
  >
    <div
      class="flex items-center no-wrap q-mt-md"
      :class="aircraft.defaultAirport ? 'justify-between' : 'justify-end'"
    >
      <aircraft-show-head-airport
        v-if="aircraft.defaultAirport"
        :airport="aircraft.defaultAirport"
        class="airport"
      />

      <!-- <aircraft-show-head-company :company="aircraft.ownedBy" class="gt-xs" /> -->
    </div>
  </show-header-wrapper>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'

import AircraftShowHeadAirport from 'components/AircraftShowHeadAirport'
// import AircraftShowHeadCompany from 'components/AircraftShowHeadCompany'
import ShowHeaderWrapper from 'components/ShowHeaderWrapper'

export default {
  name: 'AircraftShowHead',
  data () {
    return {}
  },
  mixins: [
    srcsetMixin
  ],
  components: {
    AircraftShowHeadAirport,
    // AircraftShowHeadCompany,
    ShowHeaderWrapper
  },
  props: {
    aircraft: {
      type: Object,
      required: true
    }

  },
  computed: {
    aircraftCountry () {
      return this.$transFromApi(this.aircraft.defaultAirport.country, 'name')
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.airport {
  max-width: 350px;
}
</style>
