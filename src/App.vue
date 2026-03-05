<template>
  <div id="q-app">
    <router-view :key="$route.fullPath"/>
  </div>
</template>

<script>
import { Platform } from 'quasar'
// import { dom, Platform } from 'quasar'
// const { ready } = dom

// import {
//   Plugins
// } from '@capacitor/core'
import axios from 'axios'
const axiosInstance = axios.create({
})

import {StatusBar} from '@capacitor/status-bar'

function onDeviceReady () {
  StatusBar.hide() // eslint-disable-line no-undef
}

export default {
  name: 'App',
  preFetch ({ store, ssrContext }) {
    const platform = process.env.SERVER
      ? Platform.parseSSR(ssrContext)
      : Platform // otherwise we're on client

    if (platform.is.cordova) {
      document.addEventListener('deviceready', onDeviceReady, false)
    }


    return store.dispatch('fetchItem', {
      url: '/api/currency_rates/last'
    })
      .then((r) => {
        store.commit('mutate', {
          property: 'currency.exchangeRates',
          value: r.data
        })
      })
      .catch({})
  },
  created () {
    if (this.$q.platform.is.capacitor) { // hide status bar for mobile application
      StatusBar.hide()
    }
  },

  mounted () {
    if (process.env.CLIENT) {
      // console.log('navigator', navigator)
    }

    this.$bus.on('notifyError', (message = null) => {
      this.$q.notify({
        message: message !== null ? message : this.$t('an_error_occured'),
        type: 'warning',
        actions: [{ icon: 'close', color: 'black' }]
      })
    })

    if (process.env.CLIENT) {
      this.geolocate() // geolocate with IP
        .then(r => { // guess currency
          if (r.data.length > 0) r.data = r.data[0]
          if (r.data.currencies.length > 0 && Object.keys(this.$store.state.currency.exchangeRates.rates).indexOf(r.data.currencies[0].code) !== -1) {
            let currency = r.data.currencies[0].code
            // console.log('guess currency', currency)
            this.$store.commit('mutate', {
              property: 'currency.current',
              value: currency
            })
          }
        })
    }
  },
  meta () {
    return {
      meta: {
        description: { name: 'description', content: this.$store.state.meta.description },

        'og:title': { property: 'og:title', content: 'Search for a flight | Jet & Co' },
        'og:locale': { property: 'og:locale', content: 'en_US' },
        'og:alternate_fr': { property: 'og:alternate', content: 'fr_FR' },
        'og:alternate_de': { property: 'og:alternate', content: 'de_DE' },
        'og:description': { property: 'og:description', content: this.$store.state.meta.description },
        'og:url': { property: 'og:url', content: this.$store.state.meta.remote_base_url },
        'og:site_name': { property: 'og:site_name', content: this.$store.state.meta.title },
        'og:image': { property: 'og:image', content: this.$store.getters['meta/absoluteUrlLogo'] },
        'og:image:width': { property: 'og:image:width', content: 512 },
        'og:image:height': { property: 'og:image:height', content: 354 },
        'og:image:alt': { property: 'og:image:alt', content: this.$store.state.meta.title },

        'twitter:card': { name: 'twitter:card', content: 'summary_large_image' },
        'twitter:title': { name: 'twitter:title', content: this.$store.state.meta.title },
        'twitter:description': { name: 'twitter:description', content: this.$store.state.meta.description },
        'twitter:image': { name: 'twitter:image', content: this.$store.getters['meta/absoluteUrlLogo'] }
      },
      script: {
        ldJson: {
          type: 'application/ld+json',
          innerHTML: `{ "@context": "http://schema.org",
          "@type": "Organization",
          "url": "${this.$store.state.meta.remote_base_url}",
          "logo": "${this.$store.getters['meta/absoluteUrlLogo']}",
          "contactPoint": [{
            "@type": "ContactPoint",
            "telephone": "${this.$store.state.meta.contact_telephone}",
            "contactType": "customer support"
          }]}`
        }
      }
    }
  },
  methods: {
    geolocate () {
      return new Promise((resolve, reject) => {
        return this.$axios.get('https://www.cloudflare.com/cdn-cgi/trace')
          .then(r => {
            // console.log('geolocate', r.data)
            let locMatch = r.data.match(/loc=[A-Za-z ]+/g)

            if (!locMatch) {
              throw new Error('Location not found')
            }
            let loc = locMatch[0].split('=')[1]
            // console.log('loc', loc)
            // OLD URL
            // return this.$axios.get(`https://restcountries.eu/rest/v2/alpha/${loc}`)
            return this.$axios.get(`https://restcountries.com/v3.1/alpha/${loc}`)
          })
          .then(r => {
            // console.log('rest countries', r.data)
            resolve(r)
          })
          .catch(e => {
            // console.log(e)
            reject(e)
          })
      })
    }
  }
}
</script>

<style>
</style>
