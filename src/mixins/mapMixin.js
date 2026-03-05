import { cloneDeep, get } from 'lodash'
import { Loading, dom } from 'quasar'
const { ready } = dom
// const hash = require('object-hash')
import hash from 'object-hash'

export default {
  data () {
    return {
      refDOMElement: null,
      loading: false,
      apiConfig: {
        headers: {
          'Accept': 'application/json'
        }
      },
      lastHash: null,
      panTo: null
    }
  },
  mounted () {
    if (!process.env.CLIENT) {
      return
    }

    ready(() => {
      this.refDOMElement = document.getElementById('q-app')
      this.updateWidthDOMElement()
      this.updateHeightDOMElement()
      window.addEventListener('hashchange', this.onHashChange)
    })

    if (this.needApiCall) {
      this.loading = true
      return this.$store.dispatch('fetchItems', {
        url: this.url,
        config: this.apiConfig
      })
        .then(r => {
          // // console.log(r.data.length, 'length')
          this.$store.commit('mutate', {
            property: `${this.nameStore}.markers`,
            value: r.data
          })
          this.$store.commit('mutate', {
            property: `${this.nameStore}.hashFilter`,
            value: hash(this.filters)
          })

          if (this.markers.length > 0) {
            // // console.log('change map center')
            let configMap = cloneDeep(get(this.$store.state, this.mapConfigProperty))
            configMap.center = this.markers[0].position
            this.$store.commit('mutate', {
              property: this.mapConfigProperty,
              value: configMap
            })
          }
        })
        .catch({})
        .finally(() => {
          this.loading = false
          Loading.hide()
        })
    }

    // // console.log('api not called')
    Loading.hide()
  },
  computed: {
    markers () {
      return this.$store.state[this.nameStore].markers
    },
    heightMap () {
      return this.heightDOMElement ? (this.heightDOMElement.replace(/px/, '') - 106) + 'px' : ''
    },
    filters () {
      return this.$store.getters[`${this.nameStore}/computeFilters`]
    }
  },
  beforeDestroy () {
    window.removeEventListener('hashchange', this.onHashChange, false)
  },
  watch: {
    filters () {
      // // console.log(this.filters)
      this.loading = true
      this.$store.dispatch('fetchItems', {
        url: this.url,
        config: this.apiConfig
      })
        .then(r => {
          this.$store.commit('mutate', {
            property: `${this.nameStore}.markers`,
            value: r.data
          })
          this.$store.commit('mutate', {
            property: `${this.nameStore}.hashFilter`,
            value: hash(this.filters)
          })

          if (this.markers.length > 0) {
            // // console.log('change map center')
            // // console.log('pan to parent')
            this.panTo = this.markers[0].position
          }
        })
        .catch({})
        .finally(() => {
          this.loading = false
        })
    }
  }
}
