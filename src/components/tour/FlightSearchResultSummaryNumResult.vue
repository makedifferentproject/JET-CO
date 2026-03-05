<template>
  <div class="text-center text-subtitle1 flex justify-center items-center">
    <div>
      {{
        $t("label.flight_found", numResults, {
          count: numResults
        })
      }}

    </div>
    <q-badge
      color="jc-yellow"
      class="q-mx-sm q-py-xs jc-badge"
      text-color="black"
      :label="numResults"
      style="border-radius:0"
    />
    <div v-if="radius">
      <q-icon
        name="img:/statics/radius.svg"
        size="20px"
        style="margin-right: 10px;margin-left: 20px;"
      />
      <small>{{ radius }}</small>
    </div>
  </div>

</template>

<script>
export default {
  name: 'FlightSearchResultSummaryNumResult',
  data () {
    return {
      rayons: [
        false,
        { 'id': 1, 'name': '25 miles', 'value': 1 },
        { 'id': 2, 'name': '50 miles', 'value': 2 },
        { 'id': 3, 'name': '100 miles', 'value': 3 },
        { 'id': 4, 'name': '200 miles', 'value': 4 },
        { 'id': 5, 'name': '500 miles', 'value': 5 }
      ]
    }
  },
  computed: {
    numResults () {
      // console.log('%cRESULT:' + this.$store.state.flightSearch.aircraftResults.length, 'color:cyan')
      return this.$store.state.flightSearch.aircraftResults.length
    },
    radius () {
      if (this.rayons[this.$store.state.flightSearch.lastSearch.radius]) {
        return this.rayons[this.$store.state.flightSearch.lastSearch.radius].name
      }
      return false
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../../css/app.styl';
.jc-badge {
  font-size: 1.2rem;
  line-height: 1.2rem;
}
</style>
