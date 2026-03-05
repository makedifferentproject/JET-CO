<template>
  <router-link :to="{ name: 'aircraft_show', params: { slug: aircraft.slug } }">
    <basic-card-item
      :label="aircraftName"
      :imageSrcset="imageSrcset"
      :imageSrc="imageSrc"
      class="cursor-pointer"
    />
  </router-link>
</template>

<script>
import srcsetMixin from 'mixins/srcsetMixin'
import BasicCardItem from 'components/BasicCardItem'
export default {
  name: 'CompanyShowAircraftWrapper',
  props: {
    aircraft: {
      type: Object,
      required: true
    }
  },
  mixins: [
    srcsetMixin
  ],
  components: {
    BasicCardItem
  },
  computed: {
    aircraftName () {
      return this.aircraft.model.modelFullName + ' - ' + this.aircraft.registrationNumber
    },
    hasImage () {
      return this.aircraft.pictures.length > 0
    },
    imageSrcset () {
      return this.hasImage ? this.getSrcset(this.aircraft.pictures[0]) : null
    },
    imageSrc () {
      return this.hasImage ? this.$store.state.baseAssetUrl + this.aircraft.pictures[0].imageName : '/statics/private_jet.jpg'
    }
  }
}
</script>
