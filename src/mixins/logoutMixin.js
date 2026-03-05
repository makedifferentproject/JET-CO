export default {
  methods: {
    logout () {
      this.$store.dispatch('user/resetUser')
      this.$router.push('/')
      this.$q.notify({
        message: this.$t('notify.logout'),
        actions: [{
          icon: 'close',
          color: 'white'
        }]
      })
    }
  }
}
