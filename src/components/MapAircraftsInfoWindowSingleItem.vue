<template>
  <a :href="'/aircrafts/' + aircraft.slug" style="color:#000">
    <div
      style="cursor:pointer;text-align:center;margin-bottom:10px;margin-top:10px"
      :data-id="aircraft.slug"
    >
      <map-info-window-basic-image
        :image="image"
        v-if="image"
        style="max-width:120px"
      />
    </div>
    <div
      :data-id="aircraft.slug"
    >

      <div
        style="cursor:pointer"
        class="text-uppercase text-weight-bold"
      >
        {{ aircraft.model.modelFullName }} - {{aircraft.registrationNumber}}
      </div>

    </div>
  </a>
</template>

<script>
import MapInfoWindowBasicImage from 'components/MapInfoWindowBasicImage'
export default {
  name: 'MapAircratsInfoWindowSingleItem',
  props: {
    aircraft: {
      type: Object,
      required: true
    }
  },
  components: {
    MapInfoWindowBasicImage
  },
  computed: {
    image () {
      return this.aircraft.pictures.length > 0 ? this.aircraft.pictures[0] : this.aircraft.ownedBy.logo
    }
  }
}
</script>
