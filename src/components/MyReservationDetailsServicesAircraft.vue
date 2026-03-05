<template>
  <div class="row bg-grey-2 q-pb-xs q-px-xs q-gutter-xs justify-center rounded-borders">
    <base-leg-icon-aircraft
      image="/statics/seats.svg"
      :label="$t('aircraft.seatsAvailable')"
    >
      <span>{{ aircraft.seatsAvailable }}</span>
    </base-leg-icon-aircraft>
    <base-leg-icon-aircraft
      v-for="service in aircraft.aircraftServices"
      :key="service['@id']"
      :image="$store.state.baseAssetUrl + service.icon.imageName"
      :label="$transFromApi(service, 'label')"
    ></base-leg-icon-aircraft>
  </div>
</template>

<script>
export default {
  name: 'MyReservationDetailsServicesAircraft',
  props: {
    aircraft: {
      type: Object,
      required: true
    }
  }
}
</script>

<style>
</style>
