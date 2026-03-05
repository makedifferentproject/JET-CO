<template>

  <q-select filled class="sortSelect" v-model="sortByValue" :options="sortOptions" @update:model-value="sortBy" :label="$t('label.sort_by')"/>

</template>

<script>
export default {
  name: 'SortSearchResults',
  components: {
  },
  props: {
    results: {
      type: Array,
      required: true
    }
  },
  data () {
    return {
      sortByValue: { label: 'Prix croissant', value: 'prixASC' },
      sortOptions: [
        { label: this.$t('label.price') + ' ' + this.$t('label.ascending').toLowerCase(), value: 'prixASC' },
        { label: this.$t('label.price') + ' ' + this.$t('label.descending').toLowerCase(), value: 'prixDESC' },
        { label: this.$t('label.duration') + ' ' + this.$t('label.ascending').toLowerCase(), value: 'dureeASC' },
        { label: this.$t('label.duration') + ' ' + this.$t('label.descending').toLowerCase(), value: 'dureeDESC' }
      ]
    }
  },
  methods: {
    sortBy () {
      switch (this.sortByValue.value) {
        case 'prixASC':
          this.results.sort((a, b) => a.fare - b.fare)
          break
        case 'prixDESC':
          this.results.sort((a, b) => b.fare - a.fare)
          break
        case 'dureeASC':
          this.results.sort((a, b) => a.flightDuration - b.flightDuration)
          break
        case 'dureeDESC':
          this.results.sort((a, b) => b.flightDuration - a.flightDuration)
          break

        default:
          this.results.sort((a, b) => a.fare - b.fare)
      }
    }
  }
}
</script>

<style>
.sortSelect{
  display:inline-flex
}
</style>
