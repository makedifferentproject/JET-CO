<template>
  <div>

    <live-quote-type-aircraft-three
      v-if="!hideTypeAircraft"
      class="q-pb-lg"
      :type="form.typeAircraft"
      @input="updateFlightSearchTypeAircraft($event)"
      @update:model-value="updateFlightSearchTypeAircraft($event)"
    />

    <live-quote-airline-category
      color="black"
      :value="form.airlineCategory"
      @input="updateSearchParams('airlineCategory', $event)"
      @update:model-value="updateSearchParams('airlineCategory', $event)"
      style="max-width:300px"
      class="q-mx-auto q-px-sm q-mt-lg"
    />
<!--
    <live-quote-radius

      color="black"
      :value="form.radius"
      @input="updateSearchParams('radius', $event)"
      style="max-width:100%"
      class="q-mx-auto q-px-sm q-mt-lg"
    /> -->

    <!-- <div
      class="row q-gutter-sm justify-center q-mt-md"
    >
      <live-quote-tabs-btn
        tab="return"
        :label="$t('tab.return')"
      />
      <live-quote-tabs-btn
        tab="one_way"
        :label="$t('tab.one_way')"
      />
    </div> -->

    <q-tab-panels
      v-model="currentTab"
      animated
      class="bg-transparent"
    >
      <!-- <q-tab-panel name="return">
        <live-quote-tabs-return-airline />
      </q-tab-panel> -->

      <q-tab-panel name="one_way">
        <live-quote-tabs-one-way-airline />
      </q-tab-panel>
    </q-tab-panels>

  </div>
</template>

<script>
import { cloneDeep } from 'lodash'
import flightSearchMixin from 'mixins/flightSearchMixin'

// import LiveQuoteAircraftCategory from 'components/LiveQuoteAircraftCategory'
// import LiveQuoteAircraftCategoryTwo from 'components/LiveQuoteAircraftCategoryTwo'
// import LiveQuoteAircraftServices from 'components/LiveQuoteAircraftServices'
/// import LiveQuoteMoreOptions from 'components/LiveQuoteMoreOptions'
import LiveQuoteAirlineCategory from 'components/airline/LiveQuoteAirlineCategory.vue'
// import LiveQuoteTabsReturnAirline from 'components/airline/LiveQuoteTabsReturn.vue'
import LiveQuoteTabsOneWayAirline from 'components/airline/LiveQuoteTabsOneWay.vue'
// import LiveQuoteTabsBtn from 'components/LiveQuoteTabsBtn'
// import LiveQuoteTabsMultiDestination from 'components/LiveQuoteTabsMultiDestination.vue'
import LiveQuoteTypeAircraftThree from 'components/LiveQuoteTypeAircraftThree'
// import LiveQuoteRadius from 'components/tour/LiveQuoteRadius'
// import LiveQuoteYearRelease from 'components/LiveQuoteYearRelease'

export default {
  name: 'LiveQuoteFormThree',
  props: {
    hideAircraftCategory: {
      type: Boolean,
      default: false
    },
    hideCargoInput: {
      type: Boolean,
      default: false
    },
    hideMedicalInput: {
      type: Boolean,
      default: false
    },
    hideMoreOptions: {
      type: Boolean,
      default: false
    },
    hideTabsNavigation: {
      type: Boolean,
      default: false
    },
    hideTypeAircraft: {
      type: Boolean,
      default: true
    }
  },
  components: {
    LiveQuoteAirlineCategory,
    // LiveQuoteAircraftCategoryTwo,
    // LiveQuoteAircraftServices,
    // LiveQuoteMoreOptions,
    // LiveQuoteTabsBtn,
    // LiveQuoteRadius,
    // LiveQuoteTabsMultiDestination,
    LiveQuoteTabsOneWayAirline,
    // LiveQuoteTabsReturnAirline,
    LiveQuoteTypeAircraftThree
    // LiveQuoteYearRelease
  },
  mixins: [
    flightSearchMixin
  ],
  mounted(){
    this.updateSearchParams('formType', "airline")
  },
  computed: {
    currentTab: {
      get () {
        // return this.$store.state.flightSearch.currentTab
        return 'one_way'
      },
      set (value) {
        this.$store.commit('mutate', {
          property: 'flightSearch.currentTab',
          value: value
        }, {
          root: true
        })
      }
    },
    form () {

      return this.$store.state.flightSearch.searchParams
    }
  },
  methods: {
    updateFlightSearchTypeAircraft (type) {
      let payload = cloneDeep(this.form)
      payload.typeAircraft = type
      if (payload.typeAircraft === 'helicopter') {
        payload.aircraftCategory = null
      }

      this.$store.commit('mutate', {
        property: 'flightSearch.searchParams',
        value: payload
      }, {
        root: true
      })
    }
  }
}
</script>
