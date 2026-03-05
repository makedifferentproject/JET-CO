<template>

  <div>
    <div class="flex q-gutter-x-md">
      <div class="col-12 col-sm-6">
        <air-operator-filters-state
          :value="filters.state"
          style="min-width:250px"
          @input="onInput($event, 'state')"
          @update:model-value="onInput($event, 'state')"
          :fetch-items-payload="[{
            url: '/api/countries?isDefaultAirport=true&pagination=false'
          }]"
        />
      </div>
    </div>

    <div
      class="flex q-gutter-y-xs q-gutter-x-md items-center q-mt-xs filtersContainer"
    >
      <div>
        <base-checkbox
          :label="$t('typeAircraft.helicopter')"
          :value="filters.withHelicopter"
          @input="onInput($event, 'withHelicopter')"
          @update:model-value="onInput($event, 'withHelicopter')"
        />
      </div>

      <!-- <div class="flex items-center justify-end"> -->
      <base-checkbox
        :label="$t('typeAircraft.private_jet')"
        :value="filters.withPrivateJet"
        @input="onInput($event, 'withPrivateJet')"
        @update:model-value="onInput($event, 'withPrivateJet')"
        class="q-mr-md"
      />

      <air-operator-filters-aircraft-category
        :value="filters.category"
        @input="onInput($event, 'category')"
        @update:model-value="onInput($event, 'category')"
        style="width:250px"
      />
      <!-- </div> -->

    </div>
    <div class="flex q-gutter-y-xs q-gutter-x-md items-center">
      <div>
        <base-checkbox
          :label="$t('label.cargo')"
          :value="filters.isCargo"
          @input="onInput($event, 'isCargo')"
          @update:model-value="onInput($event, 'isCargo')"
          class="text-capitalize"
        />
      </div>

      <base-checkbox
        :label="$t('label.ambulance')"
        :value="filters.isAmbulance"
        @input="onInput($event, 'isAmbulance')"
        @update:model-value="onInput($event, 'isAmbulance')"
        class="text-capitalize"
      />

    </div>
  </div>
</template>

<script>
import { cloneDeep } from 'lodash'

import AirOperatorFiltersAircraftCategory from 'components/AirOperatorFiltersAircraftCategory'
import AirOperatorFiltersState from 'components/AirOperatorFiltersState'
// import AirOperatorFiltersCity from 'components/AirOperatorFiltersCity'
// import AirOperatorFiltersState from 'components/AirOperatorFiltersState'

export default {
  name: 'AircraftListFilters',
  components: {
    AirOperatorFiltersAircraftCategory,
    // AirOperatorFiltersCity,
    // AirOperatorFiltersState
    AirOperatorFiltersState
  },
  data() {
    return{
      defaultFilters:{
        "state": {
          "@id": "/api/countries/236",
          "@type": "Country",
          "id": 236,
          "code": "US",
          "translations": {
            "fr": {"name": "États-Unis"},
            "en": {"name": "United States"},
            "de": {"name": "Vereinigte Staaten"}
          },
          "name": "United States"
        },
        "isCargo": false,
        "isAmbulance": false,
        "withPrivateJet": false,
        "withHelicopter": false,
        "category": null
      }
    }
  },
  computed: {
    filters () {
      if(typeof this.$store.state.aircraft.filters == "undefined"){
        this.$store.commit('mutate', {
          property: 'aircraft.filters',
          value: this.defaultFilters
        })
      }
      return this.$store.state.aircraft.filters
    }
  },
  methods: {
    onInput (value, attr) {
      let filters = cloneDeep(this.filters)
      filters[attr] = value
      this.$store.commit('mutate', {
        property: 'aircraft.filters',
        value: filters
      })
    }
  }
}
</script>

<style lang="stylus" scoped>
.filtersContainer {
  justify-content: flex-end;

  @media screen and (max-width: $breakpoint-xs) {
    justify-content: flex-start;
  }
}
</style>
