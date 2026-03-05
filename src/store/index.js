// import createApp from 'vue'
import { Vuex, createStore } from 'vuex';
// import App from '../App.vue';

import aircraft from './aircraft/index.js'
import company from './company/index.js'
import currency from './currency/index.js'
import emptyLegs from './emptyLegs/index.js'
import favorite from './favorite/index.js'
import flightSearch from './flightSearch/index.js'
import glossary from './glossary/index.js'
import iframeAuthorization from './iframeAuthorization/index.js'
import map from './map/index.js'
import meta from './meta/index.js'
import page from './page/index.js'
import reservation from './reservation/index.js'
import user from './user/index.js'
import tour from './tour/index.js'

import {axiosInstance} from 'src/boot/axios';

import {
  get,
  set
} from 'lodash'

// Vue.use(Vuex)

// const app = createApp(App);
// // console.log("%c==DEBUG==","color:lime");
// // console.log(axiosInstance);



const store = createStore({
  modules: {
    aircraft,
    company,
    currency,
    emptyLegs,
    favorite,
    flightSearch,
    glossary,
    iframeAuthorization,
    map,
    meta,
    page,
    reservation,
    user
  },
  state: {

    baseAssetUrl: process.env.IMG_URL,
    basePdfUrl: process.env.PDF_URL,
    baseApiUrl: process.env.API_URL,

    errorsApi: [],
    errorsClient: false,
    routePending: null,

    localeAppVsApiValues: {
      'fr': 'fr', // app value vs api value
      'en-us': 'en',
      'de': 'de'
    },

    currentYear: new Date().getFullYear(),

    urlAboutUs: 'https://news.jetandco.com',
    previousRoute: null,
    staticPage: null

  },
  getters: {
    getLocaleAppValueFromApi: (state) => (apiValue) => {
      let locales = state.localeAppVsApiValues
      for (let v in locales) {
        if (locales[v] === apiValue) {
          return v
        }
      }
      return 'en-us'
    }
  },
  mutations: {
    mutate (state, payload) {
      set(state, payload.property, payload.value)
    },

    pushDataInArray (state, payload) {
      let array = get(state, payload.arrayProperty)
      // console.log('push data in array', array)
      array.push(...payload.data)
    },

    setErrorsApi (state, errorsApi) {
      let obj = {}
      for (let index = 0; index < errorsApi.length; index++) {
        const element = errorsApi[index]
        set(obj, element['propertyPath'], element['message'])
      }
      state.errorsApi = obj
    }
  },
  actions: {

    fetchItems (context, { url, commits = [], config = {} }) {
      return new Promise((resolve, reject) => {
        axiosInstance.get(url, config)
          .then(r => {
            // console.log('fetch items', r.data)
            for (let key in commits) {
              context.commit('mutate', {
                property: key,
                value: r.data[commits[key]]
              }, {
                root: true
              })
            }
            resolve(r)
          })
          .catch(e => reject(e.response))
      })
    },
    fetchItem (context, obj) {
      return new Promise((resolve, reject) => {
        axiosInstance.get(obj.url)
          .then(r => {
            if (obj.commit) {
              context.commit('mutate', {
                property: obj.commit.property,
                value: r.data
              }, {
                root: true
              })
            }
            // console.log('fetch item', r)
            resolve(r)
          })
          .catch(e => {
            // console.log('error fetch item', e.response)
            reject(e.response)
          })
      })
    },
    editItem (context, obj) {
      return new Promise((resolve, reject) => {
        axiosInstance.put(obj.url, obj.payload)
          .then(r => {
            // console.log(r)
            if (obj.commit) {
              context.commit(obj.commit.method, obj.commit.payload)
            }
            resolve(r)
          })
          .catch(e => reject(e.response))
      })
    },
    postItem (context, obj) {
      return new Promise((resolve, reject) => {
        axiosInstance.post(obj.url, obj.payload)
          .then(r => {
            // console.log(r)
            resolve(r)
          })
          .catch(e => {
            // console.log(e.response)
            reject(e.response)
          })
      })
    }
  },
  // enable strict mode (adds overhead!)
  // for dev mode only
  // strict: process.env.DEV
  strict: false
});

// Evite que le client écrase le store server
if (typeof window !== 'undefined' && window.__INITIAL_STATE__ !== void 0) {
  store.replaceState(window.__INITIAL_STATE__)
}

store.use = (plugin) => {
  if (typeof plugin === 'function') {
    // Appeler le plugin en lui passant le store en argument
    plugin({ store });
  }
  return store;
}


export default store;
// export default ({app}) => {
//   // app.use(store);
//   return store;
// };

/*
 * If not building with SSR mode, you can
 * directly export the Store instantiation
 */

// export default function (/* { ssrContext } */) {
//   const Store = new Vuex.Store({
//     modules: {
//       aircraft,
//       company,
//       currency,
//       emptyLegs,
//       favorite,
//       flightSearch,
//       glossary,
//       iframeAuthorization,
//       map,
//       meta,
//       page,
//       reservation,
//       user
//     },
//     state: {

//       baseAssetUrl: process.env.IMG_URL,
//       basePdfUrl: process.env.PDF_URL,
//       baseApiUrl: process.env.API_URL,

//       errorsApi: [],
//       errorsClient: false,
//       routePending: null,

//       localeAppVsApiValues: {
//         'fr': 'fr', // app value vs api value
//         'en-us': 'en',
//         'de': 'de'
//       },

//       currentYear: new Date().getFullYear(),

//       urlAboutUs: 'https://news.jetandco.com',
//       previousRoute: null

//     },
//     getters: {
//       getLocaleAppValueFromApi: (state) => (apiValue) => {
//         let locales = state.localeAppVsApiValues
//         for (let v in locales) {
//           if (locales[v] === apiValue) {
//             return v
//           }
//         }
//         return 'en-us'
//       }
//     },
//     mutations: {
//       mutate (state, payload) {
//         set(state, payload.property, payload.value)
//       },

//       pushDataInArray (state, payload) {
//         let array = get(state, payload.arrayProperty)
//         // console.log('push data in array', array)
//         array.push(...payload.data)
//       },

//       setErrorsApi (state, errorsApi) {
//         let obj = {}
//         for (let index = 0; index < errorsApi.length; index++) {
//           const element = errorsApi[index]
//           set(obj, element['propertyPath'], element['message'])
//         }
//         state.errorsApi = obj
//       }
//     },
//     actions: {

//       fetchItems (context, { url, commits = [], config = {} }) {
//         return new Promise((resolve, reject) => {
//           axiosInstance.get(url, config)
//             .then(r => {
//               // console.log('fetch items', r.data)
//               for (let key in commits) {
//                 context.commit('mutate', {
//                   property: key,
//                   value: r.data[commits[key]]
//                 }, {
//                   root: true
//                 })
//               }
//               resolve(r)
//             })
//             .catch(e => reject(e.response))
//         })
//       },
//       fetchItem (context, obj) {
//         return new Promise((resolve, reject) => {
//           axiosInstance.get(obj.url)
//             .then(r => {
//               if (obj.commit) {
//                 context.commit('mutate', {
//                   property: obj.commit.property,
//                   value: r.data
//                 }, {
//                   root: true
//                 })
//               }
//               // console.log('fetch item', r)
//               resolve(r)
//             })
//             .catch(e => {
//               // console.log('error fetch item', e.response)
//               reject(e.response)
//             })
//         })
//       },
//       editItem (context, obj) {
//         return new Promise((resolve, reject) => {
//           axiosInstance.put(obj.url, obj.payload)
//             .then(r => {
//               // console.log(r)
//               if (obj.commit) {
//                 context.commit(obj.commit.method, obj.commit.payload)
//               }
//               resolve(r)
//             })
//             .catch(e => reject(e.response))
//         })
//       },
//       postItem (context, obj) {
//         return new Promise((resolve, reject) => {
//           axiosInstance.post(obj.url, obj.payload)
//             .then(r => {
//               // console.log(r)
//               resolve(r)
//             })
//             .catch(e => {
//               // console.log(e.response)
//               reject(e.response)
//             })
//         })
//       }
//     },
//     // enable strict mode (adds overhead!)
//     // for dev mode only
//     strict: process.env.DEV
//   })

//   return Store
// }
