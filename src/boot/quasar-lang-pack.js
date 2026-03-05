// for when you don't specify quasar.conf.js > framework: 'all'
// import { Quasar } from 'quasar'
import {Quasar} from 'quasar'
// ! NOTICE ssrContext param:
export default async ({ ssrContext, store }) => {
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

  try {
    await import(
      /* webpackInclude: /(fr|de|en-us)\.js$/ */
      'quasar/lang/' + langIso
    )
      .then(lang => {
        // ! NOTICE ssrContext param:
        Quasar.lang.set(lang.default, ssrContext)
      })
  } catch (err) {
    // Requested Quasar Language Pack does not exist,
    // let's not break the app, so catching error
  }
}
