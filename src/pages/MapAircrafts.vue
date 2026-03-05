<template>
  <q-page
    ref="page"
    class="q-mx-auto"
  >

    <aircraft-header />

    <map-tabs class="q-mx-auto q-mt-md" />

    <q-linear-progress
      indeterminate
      size="8px"
      v-if="loading"
      :style="`width:${widthDOMElement};max-width:100%`"
    />

    <map-list-markers
      :markers="markers"
      :width-map="widthDOMElement"
      :height-map="heightMap"
      :info-window-maker="makeInfoWindow"
      :route-api-fn="getAircraftsByMarker"
      :pan-to="panTo"
      :map-config-property="mapConfigProperty"
    >

    </map-list-markers>
  </q-page>
</template>

<script>
import {createApp}  from 'vue'
const hash = require('object-hash')
import DOMPurify from 'dompurify'

import { groupBy } from 'lodash'

import { Loading } from 'quasar'

import DOMElementSizeListener from 'mixins/DOMElementSizeListener'
import mapMixin from 'mixins/mapMixin'

import AircraftHeader from 'components/AircraftHeader'
import MapAircraftsInfoWindow from 'components/MapAircraftsInfoWindow'
import MapListMarkers from 'components/MapListMarkers'
import MapTabs from 'components/MapTabs'

export default {
  name: 'PageMapAircrafts',
  mixins: [
    DOMElementSizeListener,
    mapMixin
  ],
  components: {
    AircraftHeader,
    MapListMarkers,
    MapTabs
  },
  data () {
    return {
      nameStore: 'aircraft',
      mapConfigProperty: 'map.aircraft.config'
    }
  },
  preFetch ({ store }) {
    Loading.show()
  },
  computed: {
    needApiCall () {
      if(typeof this.markers == "undefined") return true;
      return this.markers.length === 0 || this.hashFilterAircraft !== this.$store.state.aircraft.hashFilter
    },
    hashFilterAircraft () {
      return hash(this.filters)
    },
    url () {
      return this.$store.getters[`${this.nameStore}/getUrlMap`]
    }
  },
  methods: {
    // Vue 2
    // makeInfoWindow (apiResult) {
    //   var ComponentClass = Vue.extend(MapAircraftsInfoWindow)
    //   // // console.log(groupBy(apiResult['hydra:member'], 'aircraftCategory.name'))
    //   var instance = new ComponentClass({
    //     propsData: {
    //       aircraftsGroupedByCategory: groupBy(apiResult['hydra:member'], 'aircraftCategory.name'),
    //       numAircrafts: apiResult['hydra:totalItems']
    //     }
    //   })

    //   // // console.log('before mount', instance)
    //   instance.$mount()
    //   // // console.log('after mount', instance)

    //   return instance.$el.innerHTML
    // },
    makeInfoWindow (apiResult) {
      var div = document.createElement('div')

      try {
        var app = createApp(MapAircraftsInfoWindow, {
          aircraftsGroupedByCategory: groupBy(apiResult['hydra:member'], 'aircraftCategory.name'),
          numAircrafts: apiResult['hydra:totalItems']
        })
        app.mount(div)
      } catch (error) {
        console.error("error creation makeInfoWindow:", error);
      }


      return div
    },
    onHashChange () {
      let hash = DOMPurify.sanitize(document.URL.substr(document.URL.indexOf('#') + 1))
      if (hash.length > 0) {
        this.lastHash = hash
      }
      this.$router.replace({ name: 'map_aircrafts' }, this.onReplaceRouteComplete, this.onReplaceRouteComplete)
    },
    onReplaceRouteComplete () {
      this.$router.push({
        name: 'aircraft_show',
        params: {
          slug: this.lastHash.replace(/^\//, '')
        }
      })
    },
    getAircraftsByMarker (marker) {
      return '/api/aircrafts?ownedBy.isAircraftPageVisible&pagination=false&sameAirportAs=' + marker.id
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper {
  max-width: 1200px;
}
</style>
