import { dom } from 'quasar'
const { ready } = dom

export default {
  created () {
    if (process.env.CLIENT) {
      ready(function () {
        // console.log('window after each hook')
        window.scrollTo(0, 0)
      })
    }
  }
}
