// export default ({
//   Vue, store
// }) => {
//   Vue.filter('convertPriceTo', function (price, currency) {
//     if (currency === 'EUR') {
//       return price
//     } else {
//       return price * store.state.currency.exchangeRates.rates[currency]
//     }
//   })
// }

import { defineBoot } from '#q-app/wrappers';

export default defineBoot(({app, store}) => {
  app.config.globalProperties.$convertPriceTo = (price, currency) => {
    if (currency === 'EUR') {
      return price
    } else {
      return price * store.state.currency.exchangeRates.rates[currency]
    }
  }
});
