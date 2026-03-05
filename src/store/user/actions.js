import { axiosInstance } from "../../boot/axios.js";

export function reset ({
  commit
}) {
  return new Promise(resolve => {
    // console.log('reinitialize user store')
    commit('reset')
    resolve()
  })
}

export function resetUser ({
  dispatch
}) {
  dispatch('user/reset', null, { root: true })
  dispatch('reservation/reset', null, { root: true })
  dispatch('favorite/reset', null, { root: true })
}

export function login ({
  commit
}, payload) {
  return new Promise((resolve, reject) => {
    axiosInstance.post('/api/login_check', payload)
      .then(r => {
        resolve(r)
      })
      .catch(e => {
        reject(e.response)
      })
  })
}

export function edit ({
  commit
}, payload) {
  return new Promise((resolve, reject) => {
    axiosInstance.put(`/api/clients/${payload.id}`, payload)
      .then(r => {
        commit('mutate', {
          property: 'user.details',
          value: r.data
        }, {
          root: true
        })
        resolve(r)
      })
      .catch(e => reject(e.response))
  })
}

export function resetPasswordRequest (context, email) {
  return new Promise((resolve, reject) => {
    axiosInstance.post('/api/clients/resetting', {
      email: email
    })
      .then(r => {
        resolve(r)
      })
      .catch(e => reject(e))
  })
}
