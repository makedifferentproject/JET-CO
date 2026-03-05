<template>
  <transition-group
    appear
    enter-active-class="animated fadeInDown"
    leave-active-class="animated fadeOutUp"
  >
    <div
      v-for="(leg, idx) in form.legs"
      :key="'a' + idx"
      class="multiple-destination-leg  bg-white"
    >
      <div class="row justify-between items-center q-py-sm">
        <p class="multiple-destination-leg-title bg-jc-yellow">
          {{ this.$t("leg", 1) }} {{ idx + 1 }}
        </p>
        <q-btn
          v-if="form.legs.length > 2"
          round
          small
          outline
          color="black"
          icon="close"
          @click="$store.commit('flightSearch/removeLeg', idx)"
        />
      </div>

      <div class="row">
        <live-quote-airport
          :model="leg.airportStart"
          :label="$t('label.from')"
          from
          @input="updateSearchParams(`legs[${idx}].airportStart`, $event)"
          @update:model-value="updateSearchParams(`legs[${idx}].airportStart`, $event)"
          class="col-12"
          :typeAircraft="typeAircraft"
          :cmpAirport="leg.airportArrival"
          :pathErrorApi="`legs[${idx}].airportStart`"
        />

        <live-quote-airport
          :model="leg.airportArrival"
          :label="$t('label.to')"
          @input="updateSearchParams(`legs[${idx}].airportArrival`, $event)"
          @update:model-value="updateSearchParams(`legs[${idx}].airportArrival`, $event)"
          class="col-12"
          :typeAircraft="typeAircraft"
          :cmpAirport="leg.airportStart"
          :pathErrorApi="`legs[${idx}].airportArrival`"
        />

        <base-input-date-time
          :model="leg.dateLeg"
          from
          :labelDate="$t('label.dateDeparture')"
          :labelTime="$t('label.timeDeparture')"
          @input="updateSearchParams(`legs[${idx}].dateLeg`, $event)"
          @update:model-value="updateSearchParams(`legs[${idx}].dateLeg`, $event)"
          class="col-12"
        ></base-input-date-time>

        <base-input-num-passengers
          class="col-12"
          :numPassengers="leg.numPassengers"
          @input="updateSearchParams(`legs[${idx}].numPassengers`, $event)"
          @update:model-value="updateSearchParams(`legs[${idx}].numPassengers`, $event)"
        ></base-input-num-passengers>
      </div>
    </div>
    <div
      key="other"
      class=""
      style="background:white"
    >
      <div class="row q-mt-md justify-center">
        <q-btn
          color="black"
          rounded
          outline
          :label="$t('actions.add_another_leg')"
          @click="$store.commit('flightSearch/addAnotherLeg')"
        />
      </div>
    </div>
  </transition-group>
</template>

<script>
import flightsearchMixin from 'mixins/flightSearchMixin'

import LiveQuoteAirport from 'components/LiveQuoteAirport'
import BaseInputDateTime from './BaseInputDateTime'


export default {
  name: 'LiveQuoteTabsMultiDestination',
  components: {
    LiveQuoteAirport,
    BaseInputDateTime
  },
  mixins: [
    flightsearchMixin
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

<style lang="stylus" scoped>@require '../css/app.styl';
.multiple-destination-leg {
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.08);
  border: none;
  border-radius: 15px;
  padding: 10px 30px;
  margin-bottom: 20px;

  @media screen and (min-width: $breakpoint-xs) {
    box-shadow: none;
    border: 1px dashed #ccc;
  }
}

.multiple-destination-leg-title {
  text-transform: uppercase;
  display: inline-block;
  border-radius: 25px;
  padding: 4px 15px;
  margin-bottom: 0;
}
</style>
