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
      <base-input-date
        from
        :model="form.dateSearch"
        :label="$t('label.dateDeparture')"
        :labelTime="$t('label.timeDeparture')"
        @input="updateSearchParams('dateSearch', $event)"
        @update:model-value="updateSearchParams('dateSearch', $event)"
        class="col-12"
      ></base-input-date>

      <base-input-date
        :model="form.legs[1].dateLeg"
        :label="$t('label.dateReturn')"
        :labelDate="$t('label.dateReturn')"
        @input="updateSearchParams('legs[1].dateLeg', $event)"
        @update:model-value="updateSearchParams('legs[1].dateLeg', $event)"
        class="col-12"
        :greaterThan="form.legs[0].dateLeg"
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
import BaseInputDate from 'components/BaseInputDate'
import LiveQuoteRadius from 'components/tour/LiveQuoteRadius'

export default {
  name: 'LiveQuoteTabsReturnAirline',
  components: {
    LiveQuoteAirport,
    BaseInputDate,
    LiveQuoteRadius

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
