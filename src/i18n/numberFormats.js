let moneysSupported = [
  'AUD',
  'BGN',
  'BRL',
  'CAD',
  'CHF',
  'CNY',
  'CZK',
  'DKK',
  'EUR',
  'GBP',
  'HKD',
  'HRK',
  'HUF',
  'IDR',
  'ILS',
  'INR',
  'ISK',
  'JPY',
  'KRW',
  'MXN',
  'MYR',
  'NOK',
  'NZD',
  'PHP',
  'PLN',
  'RON',
  'RUB',
  'SEK',
  'SGD',
  'THB',
  'TRY',
  'USD',
  'ZAR'
]
let currencies = {
  'en-us': {
    currency: {
      style: 'currency', currency: 'USD'
    }
  }
}
moneysSupported.forEach(currency => {
  currencies[currency] = {
    currency: {
      style: 'currency', currency: currency, maximumFractionDigits: 0, minimumFractionDigits: 0
    }
  }
})

export default currencies
