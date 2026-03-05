import { set, get } from 'lodash'

export default {
  methods: {
    setValue (property, value, formProperty = 'form') {
      // console.log('prop', property, 'value', value)
      set(this[formProperty], property, value)
      let v = get(this.v$[formProperty], property)
      v.$touch()
    }
  }
}
