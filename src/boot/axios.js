import axios from 'axios'
import {
  i18n
} from 'src/boot/i18n'

import {
  date
} from 'quasar'

import { defineBoot } from '#q-app/wrappers'

// import { createApp } from 'vue';
// import App from '../App.vue';

// destructuring to keep only what is needed
const {
  addToDate,
  getDateDiff
} = date

// We create our own axios instance and set a custom base URL.
// Note that if we wouldn't set any config here we do not need
// a named export, as we could just `import axios from 'axios'`
const axiosInstance = axios.create({
  baseURL: process.env.API_URL
})

export default defineBoot(({ store,app}) => {
  // for use inside Vue files through axiosInstance
  // Vue.prototype.$axios = axiosInstance

  // const app = createApp(App);

  app.config.globalProperties.$axios = axiosInstance;
  // app.config.globalProperties.$api = axiosInstance;

  // logout user if any 401 response from the api is received
  axiosInstance.interceptors.response.use(function (response) {
    // Do something with response data
    return response
  }, function (error) {
    // Do something with response error
    // if (error.response.status === 401) {
    //   router.push('/user/sign-in')
    if (error.response.status === 400 && error.response.data.violations) {
      // console.log(error.response.data.violations)
      store.commit('setErrorsApi', error.response.data.violations)
    } else if (error.response.status === 401) {
      store.dispatch('user/resetUser')
    }
    return Promise.reject(error)
  })

  axiosInstance.interceptors.request.use(function (config) {
    store.commit('mutate', {
      property: 'errorsApi',
      value: []
    })
    return new Promise((resolve, reject) => {
      if (store.getters['user/isAuthenticated']) {
        config.headers['Accept-Language'] = store.state.user.details.preferredLanguage

        let now = new Date()
        let expiresAt = addToDate(new Date(store.state.user.details.requested_at * 1000), {
          seconds: store.state.user.details.expires_in
        })

        let diff = getDateDiff(now, expiresAt, 'minutes')

        if (diff >= 0) {
          // the token is not valid anymore
          // trying to refresh it
          // console.log('need to refresh token')
          axios.post(process.env.API_URL + '/api/token/refresh', {
            refresh_token: store.state.user.details.refresh_token
          })
            .then((r) => {
              // success refreshing
              // console.log('refreshed', r)
              // console.log('requested_at', parseInt(Date.now() / 1000), store.state.user.details.requested_at)
              let details = Object.assign({}, store.state.user.details)
              details.refresh_token = r.data.refresh_token
              details.token = r.data.token
              details.requested_at = parseInt(Date.now() / 1000)
              store.commit('mutate', {
                property: 'user.details',
                value: details
              }, {
                root: true
              })
              config.headers.Authorization = `Bearer ${store.state.user.details.token}`
              resolve(config)
            })
            .catch((e) => {
              // error refreshing
              store.dispatch('user/resetUser')
              reject()
            })
        } else {
          config.headers.Authorization = `Bearer ${store.state.user.details.token}`
          resolve(config)
        }
      } else {
        // the user is not authenticated
        config.headers['Accept-Language'] = i18n.locale
        config.headers.Authorization = null
        resolve(config)
      }
    })
  }, function (error) {
    // Do something with request error
    return Promise.reject(error)
  })
})

// Here we define a named export
// that we can later use inside .js files:
export {
  axiosInstance
}
