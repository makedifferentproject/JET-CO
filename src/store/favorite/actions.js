export function reset ({
  commit
}) {
  return new Promise(resolve => {
    // console.log('reinitialize favorites')
    commit('reset')
    resolve()
  })
}
