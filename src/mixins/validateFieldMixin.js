import {
  get
} from 'lodash'
export default {
  methods: {
    validate () {
      this.$bus.on('validate_fields', (payload) => {
        if (payload) {
          for (let i = 0; i < payload.refs.length; i++) {
            const ref = get(this.$refs, payload.refs[i], null)
            if (ref) {
              ref.validate()
              if (ref.hasError) {
                // // console.log('ref', ref)
                this.$store.commit('mutate', {
                  property: payload.property,
                  value: true
                }, {
                  root: true
                })
                break
              }
            }
          }
        }
      })
    },
    resetClientValidation ({
      path
    }) {
      this.$store.commit('mutate', {
        property: path,
        value: false
      }, {
        root: true
      })
    }
  },
  mounted () {
    this.validate()
  },
  destroyed () {
    this.$root.$off('validate_fields')
  }
}
