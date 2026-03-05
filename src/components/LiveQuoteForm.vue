<template>
  <div>

    <live-quote-type-aircraft
      v-if="!hideTypeAircraft"
      class="q-pb-lg"
      :type="form.typeAircraft"
      @input="updateFlightSearchTypeAircraft($event)"
      @update:model-value="updateFlightSearchTypeAircraft($event)"
    />

    <live-quote-aircraft-category
      v-if="form.typeAircraft === 'private_jet' && !hideAircraftCategory"
      color="black"
      :value="form.aircraftCategory"
      @input="updateSearchParams('aircraftCategory', $event)"
      @update:model-value="updateSearchParams('aircraftCategory', $event)"
      style="max-width:300px"
      class="q-mx-auto q-px-sm q-mt-lg"
    />

    <div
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
    </div>

    <q-tab-panels
      v-model="currentTab"
      animated
      class="bg-transparent"
    >
      <q-tab-panel name="return">
        <live-quote-tabs-return />
      </q-tab-panel>

      <q-tab-panel name="one_way">
        <live-quote-tabs-one-way />
      </q-tab-panel>

      <q-tab-panel name="multiple_destinations">
        <live-quote-tabs-multi-destination />
      </q-tab-panel>
    </q-tab-panels>

    <div class="q-pb-md">

      <div>
        <base-checkbox
          class="text-uppercase"
          :value="form.directFlight"
          @input="updateSearchParams('directFlight', $event)"
          @update:model-value="updateSearchParams('directFlight', $event)"
          :label="$t('label.direct_flight')"
        />
      </div>

      <div v-if="!hideMedicalInput">
        <base-checkbox
          class="text-uppercase"
          :value="form.isAmbulance"
          @input="updateSearchParams('isAmbulance', $event)"
          @update:model-value="updateSearchParams('isAmbulance', $event)"
          :label="$t('label.medical_only')"
        />
      </div>

      <div v-if="!hideCargoInput">
        <base-checkbox
          class="text-uppercase"
          :value="form.isCargo"
          @input="updateSearchParams('isCargo', $event)"
          @update:model-value="updateSearchParams('isCargo', $event)"
          :label="$t('label.cargo_only')"
        />
      </div>

      <!-- <div>
        <base-checkbox
          class="text-uppercase"
          :value="form.hasCarbonNeutrality"
          @input="updateSearchParams('hasCarbonNeutrality', $event)"
          :label="$t('label.carbon_neutrality_included')"
        />
      </div> -->
    </div>

    <live-quote-more-options v-if="!hideMoreOptions">
      <template v-slot:fields>
        <div class="q-gutter-sm q-py-sm">
          <q-card
            class="bg-grey-2"
            flat
          >
            <q-card-section>
              <live-quote-aircraft-services
                :model="form.aircraftServices"
                @input="updateSearchParams('aircraftServices', $event)"
                @update:model-value="updateSearchParams('aircraftServices', $event)"
              />
            </q-card-section>
          </q-card>
        </div>
        <div class="q-gutter-sm q-py-sm">
          <live-quote-year-release
            :value="form.aircraftYearOfReleaseLimit"
            @input="updateSearchParams('aircraftYearOfReleaseLimit', $event)"
            @update:model-value="updateSearchParams('aircraftYearOfReleaseLimit', $event)"
          />
        </div>
      </template>
    </live-quote-more-options>

  </div>
</template>

<script>
import { cloneDeep } from 'lodash'
import flightSearchMixin from 'mixins/flightSearchMixin'

import LiveQuoteAircraftCategory from 'components/LiveQuoteAircraftCategory'
import LiveQuoteAircraftServices from 'components/LiveQuoteAircraftServices'
import LiveQuoteMoreOptions from 'components/LiveQuoteMoreOptions'
import LiveQuoteTabsReturn from 'components/LiveQuoteTabsReturn.vue'
import LiveQuoteTabsBtn from 'components/LiveQuoteTabsBtn'
import LiveQuoteTabsMultiDestination from 'components/LiveQuoteTabsMultiDestination.vue'
import LiveQuoteTabsOneWay from 'components/LiveQuoteTabsOneWay.vue'
import LiveQuoteTypeAircraft from 'components/LiveQuoteTypeAircraft'
import LiveQuoteYearRelease from 'components/LiveQuoteYearRelease'

export default {
  name: 'LiveQuoteForm',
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
    LiveQuoteAircraftCategory,
    LiveQuoteAircraftServices,
    LiveQuoteMoreOptions,
    LiveQuoteTabsBtn,
    LiveQuoteTabsMultiDestination,
    LiveQuoteTabsOneWay,
    LiveQuoteTabsReturn,
    LiveQuoteTypeAircraft,
    LiveQuoteYearRelease
  },
  mixins: [
    flightSearchMixin
  ],
  computed: {
    currentTab: {
      get () {
        return this.$store.state.flightSearch.currentTab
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
  mounted(){
    this.updateSearchParams('formType', "charter")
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
