import { createApp } from 'vue';
import { createRouter, createWebHistory, createMemoryHistory,createWebHashHistory } from 'vue-router';
import App from '../App.vue';
import { defineRouter } from '#q-app/wrappers'
// import { dom } from 'quasar'
// const { ready } = dom

import routes from './routes.js'

// Vue.use(VueRouter)
// const app = createApp(App);


/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation
 */


export default function ({
  store, ssrContext
}) {

  const createHistory = ssrContext
  ? createMemoryHistory()
  : createWebHistory("/");

  const Router = createRouter({
    history: createHistory,
    scrollBehavior: () => ({
      x: 0,
      y: 0
    }),
    routes,

    // Leave these as is and change from quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    mode: process.env.VUE_ROUTER_MODE,
    base: process.env.VUE_ROUTER_BASE
  })


  // Router.afterEach((to, from) => {
  //   // console.log('after each hook')
  //   if (process.env.CLIENT) {
  //     ready(function () {
  //       // console.log('window after each hook')
  //       window.scrollTo(0, 0)
  //     })
  //   }
  // })

  Router.beforeEach((to, from, next) => {
    // console.log('previous Route', from)
    store.commit('mutate', {
      property: 'previousRoute',
      value: from
    })

    next()
  })

  // app.use(Router);

  return Router
}

// export default defineRouter(function ({ store, ssrContext }) {
//   const createHistory = ssrContext
//     ? createMemoryHistory
//     : (process.env.VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory)

//   const Router = createRouter({
//     scrollBehavior: () => ({ left: 0, top: 0 }),
//     routes,

//     // Leave this as is and make changes in quasar.conf.js instead!
//     // quasar.conf.js -> build -> vueRouterMode
//     // quasar.conf.js -> build -> publicPath
//     history: createHistory(process.env.VUE_ROUTER_BASE)
//   })

//   Router.beforeEach((to, from, next) => {
//     // console.log('previous Route', from)
//     store.commit('mutate', {
//       property: 'previousRoute',
//       value: from
//     })

//     next()
//   })

//   return Router
// })
