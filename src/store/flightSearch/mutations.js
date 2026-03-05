import initialState from './initialState.js'

// Below multiple destination methods

export function addAnotherLeg (state) {
  state.searchParams.legs.push({
    airportStart: null,
    airportArrival: null,
    dateLeg: null,
    numPassengers: 1
  })
}

export function removeLeg (state, idx) {
  state.searchParams.legs.splice(idx, 1)
}

export function updateAircraftResult (state, aircraftResult) {
  let idx = state.aircraftResults.findIndex(l => l.aircraft.id === aircraftResult.aircraft.id)
  state.aircraftResults.splice(idx, 1, aircraftResult)
}

export function reset (state) {
  state = Object.assign(state, { ...JSON.parse(JSON.stringify(initialState)) })
}

export function resetSearch (state) {
  state.aircraftResults = []
  state.lastSearch = null
  state.lastUrlSearch = null
}
export function resetSearchTwo (state) {
  state.aircraftResults = []
  state.lastSearch = null
  state.lastUrlSearch = null
}
export function resetSearchThree (state) {
  state.aircraftResults = []
  state.lastSearch = null
  state.lastUrlSearch = null
}
export function decrementCurrentStep (state) {
  state.currentStep--
}

export function incrementCurrentStep (state) {
  state.currentStep++
}

export function setDefaultsWidgetLiveQuote (state, { typeAircraft, aircraftCategory }) {
  // console.log('type aircraft', typeAircraft)
  // console.log('aircraft category', aircraftCategory)
  state.searchParams.isAmbulance = false
  state.searchParams.isCargo = false
  state.searchParams.aircraftServices = []
  state.searchParams.aircraftYearOfReleaseLimit = null
  state.searchParams.typeAircraft = typeAircraft
  state.searchParams.aircratfCategory = aircraftCategory
}
