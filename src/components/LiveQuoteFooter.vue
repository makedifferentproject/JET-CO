<template>
  <live-quote-more-options>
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
</template>

<script>
import LiveQuoteAircraftServices from 'components/LiveQuoteAircraftServices'
import flightSearchMixin from 'mixins/flightSearchMixin'
import LiveQuoteMoreOptions from 'components/LiveQuoteMoreOptions'
import LiveQuoteYearRelease from 'components/LiveQuoteYearRelease'

export default {
  name: 'LiveQuoteFooter',
  computed: {
    form () {
      return this.$store.state.flightSearch.searchParams
    }
  },
  components: {
    LiveQuoteAircraftServices,
    LiveQuoteMoreOptions,
    LiveQuoteYearRelease
  },
  mixins: [
    flightSearchMixin
  ]
}
</script>
