<template>
  <q-page
    ref="page"
    class="q-mx-auto"
  >
    <company-list-header />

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
      :pan-to="panTo"
      :route-api-fn="getCompaniesByMarker"
      :hide-clusters="$route.query['all_markers']=== '1'"
      :map-config-property="mapConfigProperty"
    >

    </map-list-markers>
  </q-page>
</template>

<script>
import {createApp}  from 'vue'
const hash = require('object-hash')
import DOMPurify from 'dompurify'

import { Loading } from 'quasar'
import Vue from 'vue'

import DOMElementSizeListener from 'mixins/DOMElementSizeListener'
import mapMixin from 'mixins/mapMixin'

import CompanyListHeader from 'components/CompanyListHeader'
import MapListMarkers from 'components/MapListMarkers'
import MapTabs from 'components/MapTabs'
import MapCompaniesInfoWindow from 'components/MapCompaniesInfoWindow'

export default {
  name: 'PageMapCompanies',
  preFetch ({ store }) {
    Loading.show()
    // if (!store.state.company.filters.state) {
    //   return store.dispatch('fetchItems', {
    //     url: '/api/countries?code=us'
    //   })
    //     .then((r) => {
    //       if (r.data['hydra:member'].length === 0) {
    //         return
    //       }
    //       let filters = cloneDeep(store.state.company.filters)
    //       filters.state = r.data['hydra:member'][0]

    //       // // console.log('filters', filters)

    //       store.commit('mutate', {
    //         property: 'company.filters',
    //         value: filters
    //       })
    //       // // console.log('country', r)
    //     })
    //     .catch({})
    // }
  },
  mixins: [
    DOMElementSizeListener,
    mapMixin
  ],
  components: {
    CompanyListHeader,
    MapListMarkers,
    MapTabs
  },
  data () {
    return {
      nameStore: 'company',
      mapConfigProperty: 'map.company.config'
    }
  },
  computed: {
    hashFilterCompany () {
      return hash(this.filters)
    },
    needApiCall () {
      if(typeof this.markers == "undefined") return true;
      return this.markers.length === 0 || this.hashFilterCompany !== this.$store.state.company.hashFilter
    },
    url () {
      return this.$route.query['all_markers'] === '1' ? '/api/map/companies?latitude%5Bexists%5D=true&longitude%5Bexists%5D=true&pagination=false' : this.$store.getters['company/getUrlMap']
    }
  },
  methods: {
    // makeInfoWindow (apiResult) {
    //   var ComponentClass = Vue.extend(MapCompaniesInfoWindow)
    //   var instance = new ComponentClass({
    //     propsData: {
    //       companies: apiResult['hydra:member']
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
        var app = createApp(MapCompaniesInfoWindow, {
          companies: apiResult['hydra:member']
        })
        app.mount(div)
      } catch (error) {
        console.error("error creation makeInfoWindow:", error);
      }

      return div
    },
    onHashChange () {
      // // console.log('hash change')
      let hash = DOMPurify.sanitize(document.URL.substr(document.URL.indexOf('#') + 1))
      if (hash.length > 0) {
        this.lastHash = hash
      }
      this.$router.replace({ name: 'map_companies' }, this.onReplaceRouteComplete, this.onReplaceRouteComplete)
    },
    onReplaceRouteComplete () {
      // // console.log('last hash', this.lastHash)
      let splittedHash = this.lastHash.replace(/^\//, '').split(/\//)
      // // console.log('splitted hash', splittedHash)
      this.$router.push({
        name: 'company_show',
        params: {
          slug: splittedHash[0],
          id: splittedHash[1]
        }
      })
    },
    getCompaniesByMarker (marker) {
      // // console.log('marker fn', marker)
      return '/api/companies?latitude=' + marker.position.lat + '&longitude=' + marker.position.lng
    }
  }
}
</script>

<style lang="stylus" scoped>@require '../css/app.styl';
.wrapper {
  max-width: 1200px;
}
</style>
