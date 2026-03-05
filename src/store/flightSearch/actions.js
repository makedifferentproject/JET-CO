import { axiosInstance } from "../../boot/axios.js";

export function getAirportOptions (context, payload) {
  return new Promise((resolve, reject) => {
    let url = payload.type ? `/api/airports?term=${payload.val}&type[between]=${payload.type}` : `/api/airports?term=${payload.val}`

    axiosInstance.get(url)
      .then(r => {
        // console.log(r)
        resolve(r.data['hydra:member'])
      })
      .catch(e => {
        // console.log(e)
        reject(e.response)
      })
  })
}
export function postFlightSearch (context, { payload, lastUrlSearch }) {
  return new Promise((resolve, reject) => {
    axiosInstance.post('/api/flight_searches', payload)
      .then((r) => {
        // console.log('flight search created', r)

        context.commit('mutate', {
          property: 'flightSearch.aircraftResults',
          value: r.data.aircraftResults
        }, {
          root: true
        })

        payload.legs = []
        r.data.legs.forEach(leg => {
          payload.legs.push({
            airportStart: leg.airportStart,
            airportArrival: leg.airportArrival,
            dateLeg: leg.dateLeg,
            numPassengers: leg.numPassengers
          })
        })
        payload['@id'] = r.data['@id']

        context.commit('mutate', {
          property: 'flightSearch.lastSearch',
          value: payload
        }, { root: true })

        context.commit('mutate', {
          property: 'flightSearch.lastUrlSearch',
          value: lastUrlSearch
        }, {
          root: true
        })

        resolve(r)
      })
      .catch((e) => {
        reject(e.response)
      })
  })
}
export function postFlightSearchTwo (context, { payload, lastUrlSearch }) {
  return new Promise((resolve, reject) => {
    // console.log('%cpayload', 'color:teal')
    // console.log(payload)
    var pars = '?dateSearch=' + payload.dateSearch + '&radius=' + payload.radius + '&airportStart=' + payload.airportStart + '&passengers=' + payload.numPassengers

    // removed
    // '&type=' + payload.type +

    pars += '&page=1&itemsPerPage=200'

    axiosInstance.get('/api/tours/search' + pars)
      .then((r) => {
        // console.log('flight search created Two', r)
        context.commit('mutate', {
          property: 'flightSearch.aircraftResults',
          value: r.data.data.tours
        }, {
          root: true
        })

        context.commit('mutate', {
          property: 'flightSearch.texts',
          value: r.data.data.texts
        }, {
          root: true
        })
        // payload.legs = []
        // r.data.legs.forEach(leg => {
        //   payload.legs.push({
        //     airportStart: leg.airportStart,
        //     airportArrival: leg.airportArrival,
        //     dateLeg: leg.dateLeg,
        //     numPassengers: leg.numPassengers
        //   })
        // })
        payload.legs = []
        // // console.log('LEG:', r.data.tours)
        r.data.data.tours.forEach(leg => {
          payload.legs.push({
            airportStart: leg.airportStart,
            airportArrival: leg.airportStart,
            dateLeg: leg.dateSaisonFrom,
            numPassengers: leg.maxPassengers
          })
        })
        // payload['@id'] = r.data['@id']
        // console.log('%cEND SEARCH', 'color:magenta')
        context.commit('mutate', {
          property: 'flightSearch.lastSearch',
          value: payload
        }, { root: true })

        context.commit('mutate', {
          property: 'flightSearch.lastUrlSearch',
          value: lastUrlSearch
        }, {
          root: true
        })

        resolve(r)
      })
      .catch((e) => {
        reject(e.response)
      })
  })
}
export function postFlightSearchThree (context, { payload, lastUrlSearch }) {
  return new Promise((resolve, reject) => {
    var pars = '?dateSearch=' + payload.dateSearch + '&radius=' + payload.radius + '&airportArrival=' + payload.airportArrival + '&airportStart=' + payload.airportStart + '&numPassengers=' + payload.numPassengers
    if (payload.airlineCategory) {
      pars += '&airlineCategory=' + payload.airlineCategory
    }
    // removed
    // '&type=' + payload.type +

    pars += '&page=1&itemsPerPage=200'
    axiosInstance.get('/api/airline/search' + pars)
      .then((r) => {
        // console.log('flight search created Three', r)

        context.commit('mutate', {
          property: 'flightSearch.aircraftResults',
          value: r.data.data.airlines
        }, {
          root: true
        })

        payload.legs = []
        r.data.data.airlines.forEach(leg => {
          payload.legs.push({
            airportStart: leg.airportStart,
            airportArrival: leg.airportArrival,
            dateLeg: leg.dateLeg,
            numPassengers: leg.numPassengers
          })
        })
        // payload['@id'] = r.data['@id']

        context.commit('mutate', {
          property: 'flightSearch.texts',
          value: r.data.data.texts
        }, {
          root: true
        })

        context.commit('mutate', {
          property: 'flightSearch.lastSearch',
          value: payload
        }, { root: true })

        context.commit('mutate', {
          property: 'flightSearch.lastUrlSearch',
          value: lastUrlSearch
        }, {
          root: true
        })

        resolve(r)
      })
      .catch((e) => {
        reject(e.response)
      })
  })
}

export function resetStore (context) {
  context.commit('reset')
  return context.dispatch('fetchItems', {
    url: '/api/aircraft_services',
    commits: {
      'flightSearch.aircraftServices': 'hydra:member'
    }
  }, {
    root: true
  })
}

export function notifyClient (context, id) {
  return new Promise((resolve, reject) => {
    axiosInstance.post(id + '/notify')
      .then(r => {
        // console.log(r)
        resolve(r.data)
      })
      .catch(e => {
        // console.log(e.response.data)
        reject(e.response)
      })
  })
}
