<template>
  <div class="wrapper">
    <img
      v-lazy="$store.state.baseAssetUrl + service.icon.imageName"
      class="image"
    />
    <q-tooltip anchor="top middle" self="center middle">{{$transFromApi(service,"label")}}</q-tooltip>
  </div>
</template>

<script>
export default {
  name: 'AircraftShowInfoServicesItem',
  props: {
    service: {
      type: Object,
      required: true
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper
  .image
    max-height 25px
    width auto
</style>
