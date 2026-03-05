<template>
  <div class="flex q-gutter-md">
    <aircraft-show-info-services-item
      v-for="service in services"
      :key="service['@id']"
      :service="service"
    />
  </div>
</template>

<script>
import AircraftShowInfoServicesItem from 'components/AircraftShowInfoServicesItem'
export default {
  name: 'AircraftShowInfoServices',
  components: {
    AircraftShowInfoServicesItem
  },
  props: {
    services: {
      type: Array,
      required: true
    }
  }
}
</script>
