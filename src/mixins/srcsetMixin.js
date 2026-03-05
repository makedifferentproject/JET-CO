export default {
  methods: {
    getSrcset (image) {
      let str = ''
      if (image.srcset && image.srcset.length > 0) {
        for (let i = 0; i < image.srcset.length; i++) {
          str += this.$store.state.baseApiUrl + image.srcset[i].path + ' ' + image.srcset[i].preset['w'] + 'w'
          if (i + 1 !== image.srcset.length) {
            str += ', '
          }
        }
        return str
      }
      return str
    }
  }
}
