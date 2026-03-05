<template>
  <div class="text-center text-subtitle1 flex justify-center items-center">
    <div>
      {{
        $t("label.results_for_your_search", numResults, {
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
  </div>
</template>

<script>
export default {
  name: 'FlightSearchResultSummaryNumResult',
  computed: {
    numResults () {
      return this.$store.state.flightSearch.aircraftResults.length
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.jc-badge {
  font-size: 1.2rem;
  line-height: 1.2rem;
}
</style>
