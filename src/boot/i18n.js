import { createApp }  from 'vue'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'
import App from '../App.vue';
// import store from '../store/index.js';

import numberFormats from 'src/i18n/numberFormats'
import dateTimeFormats from 'src/i18n/dateTimeFormats'

// import { Quasar } from 'quasar'
import { Quasar } from 'quasar'


const i18n = createI18n({
  locale: 'en-us',
  fallbackLocale: 'en-us',
  availableLocales: ['en-us', 'fr'],
  messages,
  numberFormats,
  dateTimeFormats,
  legacy: true
})


export default ({ app, store }) => {
  let langIso

  if (!store.getters['user/isAuthenticated']) {
    let locale = Quasar.lang.getLocale() || 'en-us'
    langIso = store.getters['getLocaleAppValueFromApi'](locale.substring(0, 2))
  } else {
    langIso = store.getters['getLocaleAppValueFromApi'](store.state.user.details.preferredLanguage)
  }

  if (!langIso) {
    langIso = 'en-us'
  }

  i18n.locale = langIso
  // Set i18n instance on app
  app.i18n = i18n
  app.config.globalProperties.i18n = i18n;
  app.config.globalProperties.$t = i18n.global.t;
  app.use(i18n);

}

export { i18n }
