<template>
  <div>
    <div class="row">

      <live-quote-radius
        color="black"
        :value="form.radius"
        @input="updateSearchParams('radius', $event)"
        @update:model-value="updateSearchParams('radius', $event)"
        style="max-width:100%"
        class="col-12"
      />

      <live-quote-airport
        :model="form.legs[0].airportStart"
        :label="$t('label.from')"
        from
        class="col-12"
        @input="updateSearchParams('legs[0].airportStart', $event)"
        @update:model-value="updateSearchParams('legs[0].airportStart', $event)"
        :typeAircraft="typeAircraft"
        :cmpAirport="[]"
        pathErrorApi="legs[0].airportStart"
      />

      <base-input-date
        from
        :model="form.dateSearch"
        :label="$t('label.dateDeparture')"
        :labelTime="$t('label.timeDeparture')"
        @input="updateSearchParams('dateSearch', $event)"
        @update:model-value="updateSearchParams('dateSearch', $event)"
        class="col-12"
      ></base-input-date>

      <base-input-num-passengers
        class="col-12"
        :numPassengers="form.legs[0].numPassengers"
        @input="updateSearchParams('legs[0].numPassengers', parseInt($event))"
        @update:model-value="updateSearchParams('legs[0].numPassengers', parseInt($event))"
      ></base-input-num-passengers>

    </div>
  </div>
</template>

<script>
import flightSearchMixin from 'mixins/flightSearchMixin'

import LiveQuoteAirport from '../LiveQuoteAirport'
import LiveQuoteRadius from 'components/tour/LiveQuoteRadius'
// import BaseInputDate from '../BaseInputDate.vue'
export default {
  name: 'LiveQuoteTabsReturntour',
  components: {
    LiveQuoteAirport,
    LiveQuoteRadius
    // BaseInputDate
  },
  mixins: [
    flightSearchMixin
  ],
  computed: {
    form () {
      return this.$store.state.flightSearch.searchParams
    },
    typeAircraft () {
      return this.form.typeAircraft
    }
  }
}
</script>
