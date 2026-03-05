export function isAuthenticated (state) {
  return state.details.token !== null
}
