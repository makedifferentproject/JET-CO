<template>
  <div class="relative-position">
    <q-img
      :src="
        !hasAircraftImage
          ? `/statics/${fallbackImageName}`
          : $store.state.baseAssetUrl + aircraft.pictures[0].imageName
      "
      :alt="aircraft.model.modelFullName"
      class="jc-img-aircraft"
    >
    </q-img>
    <div class="absolute-top-left q-pl-sm q-pt-sm gt-sm" v-if="aircraft.aircraftCategory">
      <q-btn
        :label="aircraft.aircraftCategory.name"
        outline
        :color="!hasAircraftImage ? 'black' : 'white'"
        rounded
        class="no-pointer-events"
        :srcset="hasAircraftImage ? getSrcset(aircraft.pictures[0]) : ''"
        sizes="40vw"
        size="sm"
      />
    </div>
  </div>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
export default {
  name: 'MyReservationDetailsImageAircraft',
  mixins: [
    srcsetMixin
  ],
  props: {
    aircraft: {
      type: Object,
      required: true
    }
  },
  computed: {
    hasAircraftImage () {
      return this.aircraft.pictures.length > 0
    },
    fallbackImageName () {
      return 'private_jet.jpg'
    }
  }
}
</script>

<style>
</style>
