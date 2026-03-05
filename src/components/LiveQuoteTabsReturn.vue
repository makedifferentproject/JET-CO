<template>
  <div>
    <div class="row">
      <live-quote-airport
        :model="form.legs[0].airportStart"
        :label="$t('label.from')"
        from
        class="col-12"
        @input="updateSearchParams('legs[0].airportStart', $event)"
        @update:model-value="updateSearchParams('legs[0].airportStart', $event)"
        :typeAircraft="typeAircraft"
        :cmpAirport="form.legs[0].airportArrival"
        pathErrorApi="legs[0].airportStart"
      />

      <live-quote-airport
        :model="form.legs[0].airportArrival"
        :label="$t('label.to')"
        icon="to.svg"
        @input="updateSearchParams('legs[0].airportArrival', $event)"
        @update:model-value="updateSearchParams('legs[0].airportArrival', $event)"
        class="col-12"
        :typeAircraft="typeAircraft"
        :cmpAirport="form.legs[0].airportStart"
        pathErrorApi="legs[0].airportArrival"
      />

      <base-input-date-time
        from
        :model="form.legs[0].dateLeg"
        :labelDate="$t('label.dateDeparture')"
        :labelTime="$t('label.timeDeparture')"
        @input="updateSearchParams('legs[0].dateLeg', $event)"
        @update:model-value="updateSearchParams('legs[0].dateLeg', $event)"
        class="col-12"
      ></base-input-date-time>

      <base-input-date-time
        :model="form.legs[1].dateLeg"
        :labelDate="$t('label.dateReturn')"
        :labelTime="$t('label.timeReturn')"
        @input="updateSearchParams('legs[1].dateLeg', $event)"
        @update:model-value="updateSearchParams('legs[1].dateLeg', $event)"
        class="col-12"
        :greaterThan="form.legs[0].dateLeg"
      ></base-input-date-time>
    </div>

    <base-input-num-passengers
      class="col-12"
      :numPassengers="form.legs[0].numPassengers"
      @input="updateSearchParams('legs[0].numPassengers', parseInt($event))"
      @update:model-value="updateSearchParams('legs[0].numPassengers', parseInt($event))"
    ></base-input-num-passengers>
  </div>
</template>

<script>
import flightSearchMixin from 'mixins/flightSearchMixin'

import LiveQuoteAirport from './LiveQuoteAirport'
import BaseInputDateTime from './BaseInputDateTime'

export default {
  name: 'LiveQuoteTabsReturn',
  components: {
    LiveQuoteAirport,
    BaseInputDateTime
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
