<template>
  <div>

    <live-quote-type-aircraft-two
      v-if="!hideTypeAircraft"
      class="q-pb-lg"
      :type="form.typeAircraft"
      @input="updateFlightSearchTypeAircraft($event)"
      @update:model-value="updateFlightSearchTypeAircraft($event)"
    />

    <!-- :value="form.radius" -->
    <!-- <live-quote-radius
      color="black"
      :value="form.radius"
      @input="updateSearchParams('radius', $event)"
      style="max-width:100%"
      class="q-mx-auto q-px-sm q-mt-lg"
    /> -->

    <!--<div
      class="row q-gutter-sm justify-center q-mt-md"
      v-if="!hideTabsNavigation"
    >
      <live-quote-tabs-btn
        tab="return"
        :label="$t('tab.return')"
      />
      <live-quote-tabs-btn
        tab="one_way"
        :label="$t('tab.one_way')"
      />
      <live-quote-tabs-btn
        tab="multiple_destinations"
        :label="$t('tab.multiple_destinations')"
      />
    </div>-->

    <q-tab-panels
      v-model="currentTab"
      animated
      class="bg-transparent"
    >
      <q-tab-panel name="return">
        <live-quote-tabs-return-tour />
      </q-tab-panel>

    </q-tab-panels>
<!--
    <div class="q-pb-md">

      <div>
        <base-checkbox
          class="text-uppercase"
          :value="form.directFlight"
          @input="updateSearchParams('directFlight', $event)"
          :label="$t('label.direct_flight')"
        />
      </div>

      <div v-if="!hideMedicalInput">
        <base-checkbox
          class="text-uppercase"
          :value="form.isAmbulance"
          @input="updateSearchParams('isAmbulance', $event)"
          :label="$t('label.medical_only')"
        />
      </div>

      <div v-if="!hideCargoInput">
        <base-checkbox
          class="text-uppercase"
          :value="form.isCargo"
          @input="updateSearchParams('isCargo', $event)"
          :label="$t('label.cargo_only')"
        />
      </div>

      <div>
        <base-checkbox
          class="text-uppercase"
          :value="form.hasCarbonNeutrality"
          @input="updateSearchParams('hasCarbonNeutrality', $event)"
          :label="$t('label.carbon_neutrality_included')"
        />
      </div>
    </div>
-->
  </div>
</template>

<script>
import { cloneDeep } from 'lodash'
import flightSearchMixin from 'mixins/flightSearchMixin'

// import LiveQuoteRadius from 'components/tour/LiveQuoteRadius'
// import LiveQuoteAircraftServices from 'components/LiveQuoteAircraftServices'
// import LiveQuoteMoreOptions from 'components/LiveQuoteMoreOptions'
import LiveQuoteTabsReturnTour from 'components/tour/LiveQuoteTabsReturn.vue'
// import LiveQuoteTabsBtn from 'components/LiveQuoteTabsBtn'
// import LiveQuoteTabsMultiDestination from 'components/LiveQuoteTabsMultiDestination.vue'
// import LiveQuoteTabsOneWay from 'components/LiveQuoteTabsOneWay.vue'
import LiveQuoteTypeAircraftTwo from 'components/LiveQuoteTypeAircraftTwo'
// import LiveQuoteYearRelease from 'components/LiveQuoteYearRelease'

export default {
  name: 'LiveQuoteFormTwo',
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
    // LiveQuoteRadius,
    // LiveQuoteAircraftServices,
    // LiveQuoteMoreOptions,
    // LiveQuoteTabsBtn,
    // LiveQuoteTabsMultiDestination,
    // LiveQuoteTabsOneWay,
    LiveQuoteTabsReturnTour,
    LiveQuoteTypeAircraftTwo
    // LiveQuoteYearRelease
  },
  mixins: [
    flightSearchMixin
  ],
  computed: {
    currentTab: {
      get () {
        return 'return'
      }
    },
    form () {
      return this.$store.state.flightSearch.searchParams
    }
  },
  mounted(){
    this.updateSearchParams('formType', "tour")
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
