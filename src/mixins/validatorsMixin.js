export default {
  methods: {
    lengthLessThan (val, length) {
      if (val && val.length > length) {
        return false
      }
      return true
    },
    sameAs (val1, val2) {
      return val1 === val2
    }
  }
}
