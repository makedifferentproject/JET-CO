<template>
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
      @input="updateSearchParams('legs[0].airportStart', $event)"
      @update:model-value="updateSearchParams('legs[0].airportStart', $event)"
      class="col-12"
      :typeAircraft="typeAircraft"
      :cmpAirport="form.legs[0].airportArrival"
      pathErrorApi="legs[0].airportStart"
    />

    <live-quote-airport
      :model="form.legs[0].airportArrival"
      :label="$t('label.to')"
      @input="updateSearchParams('legs[0].airportArrival', $event)"
      @update:model-value="updateSearchParams('legs[0].airportArrival', $event)"
      class="col-12"
      :typeAircraft="typeAircraft"
      :cmpAirport="form.legs[0].airportStart"
      pathErrorApi="legs[0].airportArrival"
    />

    <base-input-date
      :model="form.dateSearch"
      :label="$t('label.dateDeparture')"
      :labelDate="$t('label.dateDeparture')"
      :labelTime="$t('label.timeDeparture')"
      @input="updateSearchParams('dateSearch', $event)"
      @update:model-value="updateSearchParams('dateSearch', $event)"
      class="col-12"
      from
    ></base-input-date>

    <base-input-num-passengers
      class="col-12"
      :numPassengers="form.legs[0].numPassengers"
      @input="updateSearchParams('legs[0].numPassengers', $event)"
      @update:model-value="updateSearchParams('legs[0].numPassengers', $event)"
    ></base-input-num-passengers>
  </div>
</template>

<script>
import { mapState } from 'vuex'

import flightSearchMixin from 'mixins/flightSearchMixin'
import LiveQuoteAirport from '../LiveQuoteAirport'
import LiveQuoteRadius from 'components/tour/LiveQuoteRadius'

export default {
  name: 'LiveQuoteTabsOneWayAirline',
  components: {
    LiveQuoteAirport,
    LiveQuoteRadius
  },
  mixins: [
    flightSearchMixin
  ],
  computed: {
    ...mapState({
      form: state => state.flightSearch.searchParams
    }),
    typeAircraft () {
      return this.form.typeAircraft
    }
  }
}
</script>
