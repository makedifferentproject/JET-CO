<template>
  <!-- onclick="window.location.hash = this.getAttribute('data-id')" -->
  <a :href="'/aircrafts/' + aircraft.slug" style="color:#000"
    :data-id="aircraft.slug"
  >

    <div
      style="cursor:pointer"
      class="text-uppercase"
    >
      {{ aircraft.model.modelFullName }} - {{aircraft.registrationNumber}}
    </div>

  </a>
</template>

<script>
export default {
  name: 'MapAircratsInfoWindowCollectionItem',
  props: {
    aircraft: {
      type: Object,
      required: true
    }
  }
}
</script>
