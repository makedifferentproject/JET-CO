<template>
  <div class="full-width jc-container">
    <q-btn
      round
      icon="favorite"
      :color="isFavorite ? 'jc-yellow' : 'black'"
      flat
      @click="addFavorite"
      class="jc-btn"
    >
    </q-btn>
  </div>
</template>

<script>
export default {
  name: 'FlightSearchResultSummaryAirportsFavoriteBtn',
  props: {
    lastSearch: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      isFavorite: false
    }
  },
  methods: {
    addFavorite () {
      this.isFavorite = !this.isFavorite

      return this.$store.dispatch('editItem', {
        url: this.lastSearch['@id'],
        payload: {
          isFavorite: this.isFavorite
        }
      })
        .catch(() => {
          this.isFavorite = !this.isFavorite
          this.$bus.emit('notifyError')
        })
    }
  }
}
</script>

<style scoped lang="stylus">@require '../css/app.styl';
.jc-container
  position absolute
  bottom -22px
</style>
