import { axiosInstance } from "../../boot/axios.js";

export function getAircraftModels (context) {
  return new Promise((resolve, reject) => {
    axiosInstance.get({
      method: 'get',
      url: '/api/aircraft_models?aircrafts.pictures[exists]=true&pagination=false'
    })
      .then(r => {
        let model = r.data['hydra:member'].map(model => {
          let aircrafts = model.aircrafts.filter(aircraft => aircraft.pictures.length > 0)
          model.aircrafts = aircrafts
          return model
        })
        context.commit('mutate', {
          property: 'glossary.all',
          value: model
        }, { root: true })
        resolve(r)
      })
      .catch(e => {
        // console.log(e.response)
        // don't rely on extern website and resolve although request is rejected
        resolve(e)
      })
  })
}
