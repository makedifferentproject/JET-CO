<template>
  <div
    class="q-ml-none q-py-md bg-white q-px-sm items-center row q-mt-none full-width relative-position card"
  >
    <my-favorite-item-gt-sm
      v-if="$q.screen.gt.sm"
      :favorite="favorite"
      @inject="onInject"
    ></my-favorite-item-gt-sm>
    <my-favorite-item-lt-md
      v-else
      :favorite="favorite"
      @inject="onInject"
    ></my-favorite-item-lt-md>
  </div>
</template>

<script>
import InitialState from 'src/store/flightSearch/initialState'
import MyFavoriteItemGtSm from './MyFavoriteItemGtSm'
import MyFavoriteItemLtMd from './MyFavoriteItemLtMd'

export default {
  name: 'MyFavoriteItem',
  components: {
    MyFavoriteItemGtSm,
    MyFavoriteItemLtMd
  },
  props: {
    favorite: {
      type: Object,
      required: true
    }
  },
  methods: {
    onInject () {
      // console.log('on inject')
      let payload = this.getPayload()
      // console.log('payload', payload)
      this.$store.commit('mutate', {
        property: 'flightSearch.currentTab',
        value: this.favorite.typeFlight
      }, { root: true })

      this.$store.commit('mutate', {
        property: `flightSearch.searchParams`,
        value: payload
      }, { root: true })

      this.$router.push({ name: 'homepage' })
    },
    getPayload () {
      let payload = Object.assign({}, InitialState.searchParams)
      if (this.favorite.aircraftCategory) {
        payload.aircraftCategory = this.favorite.aircraftCategory
        // this.payload.aircraftCategory = {}
        // this.payload.aircraftCategory.label = this.favorite.aircraftCategory.name
        // this.payload.aircraftCategory.value = this.favorite.aircraftCategory['@id']
      }
      payload.typeAircraft = this.favorite.typeAircraft
      payload.hasCarbonNeutrality = this.favorite.hasCarbonNeutrality

      for (let i = 0; i < this.favorite.legs.length; i++) {
        payload.legs[i] = {
          airportArrival: this.favorite.legs[i].airportArrival,
          airportStart: this.favorite.legs[i].airportStart,
          // dateLeg: this.favorite.legs[i].dateLeg,
          numPassengers: this.favorite.legs[i].numPassengers
        }
      }

      payload.directFlight = this.favorite.directFlight
      payload.isAmbulance = this.favorite.isAmbulance
      payload.isCargo = this.favorite.isCargo
      payload.aircraftServices = this.favorite.aircraftServices.map(e => e['@id'])
      payload.aircraftYearOfReleaseLimit = this.favorite.aircraftYearOfReleaseLimit
      return payload
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.card {
  border-radius: 50px;
  margin-bottom: 1.5rem;

  // box-shadow 0px 0px 13px -8px rgba(0, 0, 0, 1)
  @media screen and (max-width: $breakpoint-sm) {
    box-shadow: 0px 0px 26px -16px rgba(0, 0, 0, 1);
    margin-bottom: 2.5rem;
  }
}
</style>
