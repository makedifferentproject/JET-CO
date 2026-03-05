export function reset ({
  commit
}) {
  return new Promise(resolve => {
    // console.log('reinitialize map')
    commit('reset')
    resolve()
  })
}
