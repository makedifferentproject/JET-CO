import queryString from 'query-string'
import { cloneDeep } from 'lodash'

export function computeFilters (state) {
  let payload = { 'order[name]': 'asc' }

  if(typeof state.filters == "undefined") return payload;

  if (state.filters.city) {
    payload.city = state.filters.city
  }

  if (state.filters.state) {
    if (state.filters.state['@type'] === 'Country') {
      payload['country.id'] = state.filters.state.id
    } else {
      payload['addressRegion.id'] = state.filters.state.id
    }
  }

  let types = []
  if (state.filters.withPrivateJet) {
    types.push('private_jet')
  }

  if (state.filters.withHelicopter) {
    types.push('helicopter')
  }

  if (types.length > 0) {
    payload['aircrafts.type[]'] = types
  }

  if (state.filters.category) {
    payload['aircrafts.aircraftCategory.id'] = state.filters.category.id
  }

  // // console.log('payload filter', payload)

  return payload
}

export function getUrlCompany (state, getters) {
  let url = queryString.stringifyUrl({ url: '/api/companies', query: getters.computeFilters })
  // // console.log('url filter', url)
  return url
}

export function getUrlMap (state, getters) {
  let payload = cloneDeep(getters.computeFilters)

  payload.pagination = false
  payload['latitude[exists]'] = true
  payload['longitude[exists]'] = true

  let url = queryString.stringifyUrl({ url: '/api/map/companies', query: payload })
  // // console.log('url filter', url)
  return url
}
