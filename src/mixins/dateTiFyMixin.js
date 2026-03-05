export default {
  methods: {
    dateTiFy (value) {
      return value instanceof Date ? value : new Date(value)
    }
  }
}
