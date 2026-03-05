import App from '../App.vue';
import store from '../store/index.js';
// import this.$axios from './axios.js';
// import transFromApi from './filters/transFromApi.js';
// import convertPriceTo from './filters/convertPriceTo.js';
// import i18n  from './i18n.js'
import VueLazyload from 'vue3-lazyload'
import Vuelidate from '@vuelidate/core'
import { createGmapVuePlugin } from '@gmap-vue/v3'
import '@gmap-vue/v3/dist/style.css';
import { createApp }  from 'vue'

import { defineBoot } from '#q-app/wrappers'

// const app = createApp(App)

// app.use(store);
// app.use(VueLazyload);



export default defineBoot(({ app, store }) => {
  app.use(VueLazyload);
  app.use(Vuelidate);

  // app.use(createGmapVuePlugin({
  //   load: {
  //     key: process.env.GOOGLE_API_KEY,
  //     libraries: 'places'
  //   },

  //   installComponents: true
  // }));

  // // // console.log("RATES");


  // Setup Store
  // if (typeof window !== 'undefined' && window.__INITIAL_STATE__ !== void 0) {
  //   store.replaceState(window.__INITIAL_STATE__)
  // }
  // app.use(store);



  store.dispatch('fetchItem', {
    url: '/api/currency_rates/last'
  })
  .then((r) => {
    store.commit('mutate', {
      property: 'currency.exchangeRates',
      value: r.data
    })
  })
  .catch({})


  // app.config.compilerOptions.isCustomElement = tag => tag.startsWith('base-'); // Exemple : balises qui commencent par "my-custom-element"
  // app.config.globalProperties.axios = this.$axios;
  // app.config.globalProperties.filters = {
  //   ...transFromApi,
  //   ...convertPriceTo
  // };


  // const requireComponent = require.context(
  //   'src/components',
  //   false,
  //   /Base[\w]+\.vue$/
  // );

  // const components = requireComponent.keys().map(fileName => {
  //   const componentConfig = requireComponent(fileName);
  //   return componentConfig.default || componentConfig;
  // });

  // components.forEach(component => {
  //   app.component(component.name, component);
  // });


  app.directive('go-back', {
    beforeMount: (el,binding) =>{
      el.addEventListener('click', () => {
        const router = binding.instance.$router
        const target = binding.value

        if (typeof target === 'string') {
          router.push(target)
        } else {
          router.back()
        }
      });
    },
    getSSRProps(binding) {
      return {}
    }
  })


});
