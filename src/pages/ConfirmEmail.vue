<template>
  <q-page padding>
  </q-page>
</template>

<script>
export default {
  name: 'UserEmailActivate',
  created () {
    if (process.env.CLIENT) {
      this.$q.loading.show()
      if (!this.$route.query.token || !this.$route.query.pending) {
        this.$q.loading.hide()
        this.$router.push({ name: 'user_authenticate' })
      }

      // console.log('pending', this.$route.query.pending, this.$route.query.pending === '0')
      this.$store.dispatch('user/resetUser')

      this.$store.dispatch('postItem', {
        url: '/api/email/confirm/' + this.$route.params.id,
        payload: {
          pending: this.$route.query.pending,
          token: this.$route.query.token
        }
      })
        .then(r => {
          this.$q.loading.hide()
          this.$q.notify({
            message: this.$t('notify.emailConfirmed')
          })
          // console.log('user', r.data)
          this.$store.commit('mutate', {
            property: 'user.details',
            value: r.data
          })
          this.$router.push({ name: 'user_reservations' }) // don't redirect to user_profile
        })
        .catch(e => {
          this.$q.loading.hide()
          // console.log(e)
          this.$bus.emit('notifyError')
          this.$router.push('/')
        })
    }
  }
}
</script>
