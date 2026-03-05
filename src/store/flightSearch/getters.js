import { cloneDeep } from 'lodash'
export const buildQueryParams = (state) => (typeFlight) => {
  let payload = cloneDeep(state.searchParams)

  if (typeFlight === 'return') {
    payload.legs[1].airportStart = payload.legs[0].airportArrival
    payload.legs[1].airportArrival = payload.legs[0].airportStart
    payload.legs.splice(2)
  } else if (typeFlight === 'one_way') {
    payload.legs.splice(1)
  }

  let queries = {}
  for (let index = 0; index < payload.legs.length; index++) {
    let leg = payload.legs[index]
    let baseQuery = 'legs[' + index + ']'
    queries[baseQuery + '.airportStart'] = leg.airportStart ? leg.airportStart['@id'] : null
    queries[baseQuery + '.airportArrival'] = leg.airportArrival ? leg.airportArrival['@id'] : null
    queries[baseQuery + '.dateLeg'] = leg.dateLeg
    queries[baseQuery + '.numPassengers'] = leg.numPassengers
  }

  queries.typeFlight = typeFlight
  queries.typeAircraft = payload.typeAircraft
  queries.aircraftCategory = payload.aircraftCategory ? payload.aircraftCategory['@id'] : null
  queries.directFlight = payload.directFlight
  queries.isAmbulance = payload.isAmbulance
  queries.isCargo = payload.isCargo
  queries.hasCarbonNeutrality = payload.hasCarbonNeutrality
  queries.aircraftServices = payload.aircraftServices
  queries.aircraftYearOfReleaseLimit = payload.aircraftYearOfReleaseLimit

  return queries
}
// TOURS
export const buildQueryParamsTwo = (state) => (typeFlight) => {
  let payload = cloneDeep(state.searchParams)
  // console.log('payload Two')
  // console.log(payload)
  if (payload.typeAircraft === 'private_jet') payload.type = 'airplane'// airplane, helicopter, other)
  else if (payload.typeAircraft === 'helicopter') payload.type = 'helicopter'
  else payload.type = 'other'

  var a = null
  if (payload.legs[0].airportStart) {
    if (payload.legs[0].airportStart.id) {
      a = payload.legs[0].airportStart.id
    }
  }
  payload.airportStart = a

  var r = null
  if (payload.radius) {
    if (payload.radius.id) {
      r = payload.radius.id
    }
  }
  payload.radius = r

  var num = null
  if (payload.legs[0].numPassengers) {
    num = payload.legs[0].numPassengers
  }
  payload.numPassengers = num

  let queries = {}

  queries.type = payload.type
  queries.radius = payload.radius
  queries.numPassengers = payload.numPassengers
  queries.dateSearch = payload.dateSearch.replace(/\//g, '-')
  queries.airportStart = payload.airportStart
  return queries
}
// AIRLINES
export const buildQueryParamsThree = (state) => (typeFlight) => {
  let payload = cloneDeep(state.searchParams)
  // console.log('payload Three')
  // console.log(payload)
  if (payload.typeAircraft === 'private_jet') payload.type = 'airplane'// airplane, helicopter, other)
  else if (payload.typeAircraft === 'helicopter') payload.type = 'helicopter'
  else payload.type = 'other'

  var c = null
  if (payload.airlineCategory) {
    if (payload.airlineCategory.id) {
      c = payload.airlineCategory.id
    }
  }
  payload.airlineCategory = c

  var a = null
  if (payload.legs[0].airportStart) {
    if (payload.legs[0].airportStart.id) {
      a = payload.legs[0].airportStart.id
    }
  }
  payload.airportStart = a

  var s = null
  if (payload.legs[0].airportArrival) {
    if (payload.legs[0].airportArrival.id) {
      s = payload.legs[0].airportArrival.id
    }
  }
  payload.airportArrival = s

  var r = null
  if (payload.radius) {
    if (payload.radius.id) {
      r = payload.radius.id
    }
  }
  payload.radius = r

  var num = payload.numPassengers
  if (payload.legs[0].numPassengers) {
    num = payload.legs[0].numPassengers
  }
  payload.numPassengers = num

  let queries = {}
  queries.type = payload.type
  queries.radius = payload.radius
  queries.dateSearch = payload.dateSearch.replace(/\//g, '-')
  queries.airportStart = payload.airportStart
  queries.airportArrival = payload.airportArrival
  queries.airlineCategory = payload.airlineCategory
  queries.numPassengers = payload.numPassengers

  return queries
}
export function getRequestedAircraftResults (state) {
  return state.aircraftResults.filter(e => e.isRequested)
}

export function getQuoteRequests (state, getters, rootState) {
  let reservations = []

  let aircraftResults = getters.getRequestedAircraftResults

  for (let i = 0; i < aircraftResults.length; i++) {
    let r = {}
    r.aircraft = aircraftResults[i].aircraft['@id']
    r.aircraftServices = state.lastSearch.aircraftServices
    r.typeFlight = state.lastSearch.typeFlight
    r.directFlight = state.lastSearch.directFlight
    r.aircraftYearOfReleaseLimit = state.lastSearch.aircraftYearOfReleaseLimit
    r.note = state.note
    r.flightSearch = state.lastSearch['@id']

    let legs = []

    for (let j = 0; j < state.lastSearch.legs.length; j++) {
      let leg = state.lastSearch.legs[j]
      legs.push({
        airportStart: leg.airportStart['@id'],
        airportArrival: leg.airportArrival['@id'],
        dateLeg: leg.dateLeg,
        numPassengers: leg.numPassengers
      })
    }

    r.reservationLegs = legs

    reservations.push(r)
  }

  return reservations
}
