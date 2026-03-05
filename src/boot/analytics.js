import {
  uid,
  Platform,
  LocalStorage
} from 'quasar'
import axios from 'axios'
import {
  version,
  productName
} from '../../package.json'

const ga = {
  /**
   * Documentation for each parameter is available at this URL :
   * https://developers.google.com/analytics/devguides/collection/protocol/v1/parameters#<param>
   * ex : https://developers.google.com/analytics/devguides/collection/protocol/v1/parameters#an
   */
  defaultParams (platform) {
    return {
      // Protocol Version
      v: 1,
      // Tracking ID / Web Property ID
      tid: 'UA-144873144-1',
      // Data Source
      // ds: (platform.is.cordova ? 'app' : 'website'),
      ds: (platform.is.capacitor || platform.is.cordova ? 'app' : 'website'),
      // Client ID
      cid: this.getCid(),
      // Application Name
      an: productName,
      // Application ID
      aid: 'com.jetandco.app',
      // Application Version
      av: 'v' + version
    }
  },
  logPage (path, name, platform) {
    let params = {
      ...this.defaultParams(platform),
      // Hit type
      t: 'pageview',
      // Document location URL
      dl: path
    }
    axios.get('https://www.google-analytics.com/collect', {
      params
    })
  },
  logEvent (category, action, label, value) {
    let params = {
      ...this.defaultParams(),
      // Hit type
      t: 'event',
      // Event Category
      ec: category,
      // Event Action
      ea: action,
      // Event Label
      el: label,
      // Event Value
      ev: value
    }
    axios.get('https://www.google-analytics.com/collect', {
      params
    })
  },
  getCid () {
    if (!LocalStorage.has('cid')) {
      LocalStorage.set('cid', uid())
    }
    return LocalStorage.getItem('cid')
  }
}

export default ({
  router,
  ssrContext
}) => {
  const platform = process.env.SERVER
    ? Platform.parseSSR(ssrContext)
    : Platform
  router.afterEach((to, from) => {
    // if (LocalStorage.getItem('acceptCookie') || Platform.is.capacitor || Platform.is.cordova) {
    // // console.log('tracking')
    ga.logPage(to.path, to.name, platform)
    // }
  })
}
