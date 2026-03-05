<template>
  <div class="row jc-container q-px-md q-my-sm">
    <my-favorite-item-leg-airport
      :airport="leg.airportStart"
    ></my-favorite-item-leg-airport>
    <my-favorite-item-leg-airport
      :airport="leg.airportArrival"
      :start="false"
    ></my-favorite-item-leg-airport>
  </div>
</template>

<script>
import MyFavoriteItemLegAirport from './MyFavoriteItemLegAirport'
export default {
  name: 'MyFavoriteItemLeg',
  components: {
    MyFavoriteItemLegAirport
  },
  props: {
    leg: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-container
  border 1px dashed $jc-black
  border-radius 2rem
</style>
