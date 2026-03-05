import {
  has,
  get
} from 'lodash'

export default {
  methods: {
    getErrorFromApi (path) {
      return get(this.errorsApi, path)
    },
    hasErrorFromApi (path) {
      return has(this.errorsApi, path)
    },
    resetErrorsFromApi () {
      this.$store.commit('mutate', {
        property: 'errorsApi',
        value: []
      }, {
        root: true
      })
    }

  },
  computed: {
    errorsApi () {
      return this.$store.state.errorsApi
    }
  },
  mounted () {
    this.resetErrorsFromApi()
  }
}
