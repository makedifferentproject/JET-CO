import {
  date
} from 'quasar'

export function getAllReservations (state) {
  return state.classics.concat(state.emptyLegs).sort((a, b) => {
    // // console.log(a.createdAt, b.createdAt)
    return date.getDateDiff(a.createdAt, b.createdAt, 'seconds') > 0 ? -1 : 1
  })
}

export function getFilteredReservations (state, getters) {
  if (state.currentFilter === null) {
    return getters.getAllReservations
  } else {
    return getters.getAllReservations.filter(e => {
      if (e['@type'] === 'EmptyLegsReservation') {
        return e.status === state.currentFilter
      } else {
        let confirmed = false
        for (let i = 0; i < e.reservations.length; i++) {
          if (e.reservations[i].status === state.currentFilter) {
            confirmed = true
            break
          }
        }
        return confirmed
      }
    })
  }
}
