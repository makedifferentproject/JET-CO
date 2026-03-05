
import queryString from 'query-string'
import { cloneDeep } from 'lodash'

export function computeFilters (state) {
  let payload = { 'ownedBy.isAircraftPageVisible': true }

  if(typeof state.filters == "undefined") return payload;

  if (state.filters.state) {
    payload['defaultAirport.country.id'] = state.filters.state.id
  }

  payload.isCargo = state.filters.isCargo
  payload.isAmbulance = state.filters.isAmbulance

  let types = []
  if (state.filters.withPrivateJet) {
    types.push('private_jet')
  }

  if (state.filters.withHelicopter) {
    types.push('helicopter')
  }

  if (types.length > 0) {
    payload['type[]'] = types
  }

  if (state.filters.category) {
    payload['aircraftCategory.id'] = state.filters.category.id
  }

  // // console.log('payload filter', payload)

  return payload
}

export function getUrlMap (state, getters) {
  let payload = cloneDeep(getters.computeFilters)

  payload.pagination = false

  let url = queryString.stringifyUrl({ url: '/api/map/aircrafts', query: payload })
  // // console.log('url filter', url)
  return url
}
