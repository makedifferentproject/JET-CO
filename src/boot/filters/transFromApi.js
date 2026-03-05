import { defineBoot } from '#q-app/wrappers'

// export default ({
//   Vue, app
// }) => {
//   Vue.filter('transFromApi', function (entity, prop) {
//     let locale = app.i18n.locale.substring(0, 2)
//     if (entity.translations[locale] && entity.translations[locale][prop]) {
//       return entity.translations[locale][prop]
//     } else {
//       if (entity.translations.en && entity.translations.en[prop]) {
//         return entity.translations.en[prop]
//       } else {
//         return ''
//       }
//     }
//   })
// }

export default defineBoot(({app}) => {
  app.config.globalProperties.$transFromApi = (entity, prop) => {

    let locale = app.i18n.locale.substring(0, 2);

    if(typeof entity == "undefined") return "";
    if(typeof entity.translations == "undefined") return "";

    if (entity.translations[locale] && entity.translations[locale][prop]) {
      return entity.translations[locale][prop]
    } else {
      if (entity.translations.en && entity.translations.en[prop]) {
        return entity.translations.en[prop]
      } else {
        return ''
      }
    }
  }
});
