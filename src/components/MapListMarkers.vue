<template>
  <div ref="container">
    <transition
      appear
      mode="out-in"
      enter-active-class="animated fadeIn"
      leave-active-class="animated fadeOut"
    >
      <div ref="mapRef" style="height:90vh; width:100%"></div>

    </transition>
  </div>
</template>


<script>
import { cloneDeep, get } from 'lodash'

// import { utilities } from '@gmap-vue/v3'
import { MarkerClusterer } from "@googlemaps/markerclusterer";

import { debounce } from 'quasar'

export default {
  name: 'MapListMarkers',
  props: {
    markers: {
      type: Array,
      required: true
    },
    widthMap: {
      type: String
    },
    heightMap: {
      type: String
    },
    infoWindowMaker: {
      type: Function,
      required: true
    },
    panTo: {
      type: Object
    },
    routeApiFn: {
      type: Function,
      required: true
    },
    hideClusters: {
      type: Boolean,
      default: false
    },
    mapConfigProperty: {
      type: String,
      required: true
    }
  },
  components: {
    // GmapCluster,
    // Cluster
  },
  data () {
    return {
      map: null,
      mapInfo:{
        bounds: null,
        cluster: null,
        infoWindow: null,
        markers: []
      },
      defaultMapCenter: {
        lat: 37.99616268, lng: -99.140625
      },
      infoOptions: {
        content: '',
        // optional: offset infowindow so it visually sits nicely on top of our marker
        pixelOffset: {
          width: 0,
          height: -35
        }
      },
      infoWindowPos: null,
      infoWinOpen: false,
      currentMidx: null
    }
  },
  computed: {
    mapConfig () {
      return get(this.$store.state, this.mapConfigProperty)
    },
    stateMapCenter () {
      return this.mapConfig.center
    },
    iconMarker () {
      return process.env.API_URL + '/static/airport_map.svg'
    }
  },
  created () {
    // // console.log("CRATED");

  },
  mounted() {
    // // console.log("MOUTNED");
    this.loadGoogleMaps()
    .then(() => {
      this.initMap()
    })
  },
  methods: {
    loadGoogleMaps() {
      let src = "https://maps.googleapis.com/maps/api/js?key="+process.env.GOOGLE_API_KEY

      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src*="maps.googleapis.com/maps/api/js"]`)) {
          resolve()
          return
        }
        let script = document.createElement("script")
        script.src = src
        script.async = true
        script.defer = true
        script.onload = resolve
        script.onerror = reject
        document.head.appendChild(script)
      })
    },
    initMap() {
      this.map = new google.maps.Map(this.$refs.mapRef, {
        center: this.defaultMapCenter,
        mapId: "62f1f38bd63802f827e0d3bf",
        zoomControl: true,
        mapTypeControl: false,
        scaleControl: true,
        streetViewControl: false,
        rotateControl: false,
        fullscreenControl: true,
        disableDefaultUi: false,
        styles: null,
        gestureHandling: 'cooperative',
        maxZoom: 17,
        zoom: 4
      })

      this.mapInfo.bounds = new google.maps.LatLngBounds()

      this.mapInfo.infoWindow = new google.maps.InfoWindow({
        content: ""
      });

      if(this.markers){
        this.addMarkers(this.markers)
      }

    },
    addMarkers(markers) {
      var tempMarkers = []

      markers.forEach(marker => {

        let gmMarker = new google.maps.Marker({
          position: marker.position,
          icon: this.iconMarker
        })

        gmMarker.addListener("click", async () => {

          let content = "";
          this.mapInfo.infoWindow.setContent(this.$store.state.map.spinner);

          this.$store.dispatch('fetchItem', {url: this.routeApiFn(marker)})
          .then(r => {
            try {
              content = this.infoWindowMaker(r.data);

              this.mapInfo.infoWindow.setContent(content);

              this.mapInfo.infoWindow.open({
                anchor: gmMarker,
                map: this.map,
                shouldFocus: false
              });
            } catch (error) {
              console.error("toogleInfoWindow",error);
            }
          })
          .catch(e => {
            content = this.$t('an_error_occured')
          })

        });

        // Gather markers position for clusters
        tempMarkers.push(gmMarker)

        // Gather markers position for bounds
        this.mapInfo.bounds.extend(marker.position)
      })

      // Center the map on the results
      this.map.fitBounds(this.mapInfo.bounds)

      // Set clusters
      this.mapInfo.cluster = new MarkerClusterer({
        map: this.map,
        markers: tempMarkers,
        // algorithmOptions:{maxZoom: 5}
      })


    },
  },
  watch: {
    markers(newVal) {
      if(this.map){

        if(this.mapInfo.cluster){
          this.mapInfo.cluster.clearMarkers(true)
          this.mapInfo.bounds = new google.maps.LatLngBounds()

          // Redraw the map
          const z = this.map.getZoom()
          this.map.setZoom(z + 1)
          this.map.setZoom(z)
        }

        // Wait for asynchrone loading of markers from DB and add to the map
        this.addMarkers(newVal)
      }
    }
  }
}
</script>
