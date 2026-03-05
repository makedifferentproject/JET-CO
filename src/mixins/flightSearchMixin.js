export default {
  methods: {
    updateSearchParams (property, value) {
      // // // console.log("UPDATE SEARCH PARAM:",property,value);

      this.$store.commit('mutate', {
        property: 'flightSearch.searchParams.' + property,
        value: value
      }, {
        root: true
      })
    }
  }
}
