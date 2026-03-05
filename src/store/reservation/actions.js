export function reset ({
  commit
}) {
  return new Promise(resolve => {
    // console.log('reinitialize reservations')
    commit('reset')
    resolve()
  })
}
