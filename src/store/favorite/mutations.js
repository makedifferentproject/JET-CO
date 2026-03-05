import initialState from './initialState.js'
export function deleteFavorite (state, iri) {
  let idx = state.all.findIndex(l => l['@id'] === iri)
  if (idx !== -1) {
    state.all.splice(idx, 1)
  }
}

export function reset (state) {
  state = Object.assign(state, { ...JSON.parse(JSON.stringify(initialState)) })
}
