export function absoluteUrlLogo (state) {
  return state.remote_base_url + state.logo
}

export function appendedTitle (state) {
  return ' | ' + state.title
}
