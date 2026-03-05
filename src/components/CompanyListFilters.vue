<template>
  <div>
    <div class="flex q-gutter-x-md">
      <!-- :class="$style.filtersContainer" -->
      <!-- <div class="col-12 col-sm-6">
        <company-list-filters-city
          :value="filters.city"
          style="width:250px"
          @input="onInput($event, 'city')"
        />
      </div> -->
      <div class="col-12 col-sm-6">
        <air-operator-filters-state
          :value="filters.state"
          style="min-width:250px"
          @input="onInput($event, 'state')"
          @update:model-value="onInput($event, 'state')"
          :fetch-items-payload="[{
            url: '/api/countries?companies[exists]=true&pagination=false'
          }, {
            url: '/api/address_regions?companies[exists]=true&pagination=false&order[name]=asc'
          }]
          "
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
  </div>
</template>

<script>
import { cloneDeep } from 'lodash'

import AirOperatorFiltersAircraftCategory from 'components/AirOperatorFiltersAircraftCategory'
// import CompanyListFiltersButton from 'components/CompanyListFiltersButton'
// import CompanyListFiltersCity from 'components/CompanyListFiltersCity'
import AirOperatorFiltersState from 'components/AirOperatorFiltersState'

export default {
  name: 'CompanyListFilters',
  components: {
    AirOperatorFiltersAircraftCategory,
    // CompanyListFiltersButton,
    // CompanyListFiltersCity,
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
        "withPrivateJet": false,
        "withHelicopter": false,
        "category": null
      }
    }
  },
  computed: {
    filters () {
      if(typeof this.$store.state.company.filters == "undefined"){
        this.$store.commit('mutate', {
          property: 'company.filters',
          value: this.defaultFilters
        })
      }
      return this.$store.state.company.filters
    }
  },
  methods: {
    onInput (value, attr) {
      let filters = cloneDeep(this.filters)
      filters[attr] = value
      this.$store.commit('mutate', {
        property: 'company.filters',
        value: filters
      })
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.filtersContainer {
  justify-content: flex-end;

  @media screen and (max-width: $breakpoint-xs) {
    justify-content: flex-start;
  }
}
</style>
