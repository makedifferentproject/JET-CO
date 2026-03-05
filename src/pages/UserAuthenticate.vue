<template>
  <q-page padding class="row justify-center items-center">
    <auth-wrapper
      class="col-12 col-sm-8 col-md-6 col-lg-4 col-xl-3 q-my-lg"
      active-tab="login"
    >
      <user-login-form
        class="q-mt-md"
        @submit-login="submit($event)"
        :is-loading="loading"
        :is-denied="isDenied"
      >
      </user-login-form>
    </auth-wrapper>
  </q-page>
</template>

<script>
import AuthWrapper from 'components/AuthWrapper'
import UserLoginForm from 'components/UserLoginForm'
export default {
  name: 'PageUserAuthenticate',
  components: {
    AuthWrapper,
    UserLoginForm
  },
  meta () {
    return {
      title: this.$t('title.authenticate') + this.$store.getters['meta/appendedTitle']
    }
  },
  preFetch ({ store, redirect }) {
    if (store.getters['user/isAuthenticated']) {
      redirect('/user/profile')
    }
  },
  data () {
    return {
      loading: false,
      isDenied: null
    }
  },
  methods: {
    submit (payload) {
      // console.log('payload', payload)
      this.loading = true
      this.$store.dispatch('user/resetUser')
      this.$store.dispatch('user/login', payload)
        .then((r) => {
          this.$store.commit('mutate', {
            property: 'user.details',
            value: r.data
          })
          this.loading = false
          // console.log('login', r)
          if (this.$store.state.routePending) {
            this.$router.push(this.$store.state.routePending.path)
          } else {
            this.$router.push({ name: 'user_profile' })
          }
        })
        .catch((e) => {
          this.loading = false
          if (e.status === 401) {
            this.isDenied = e.data.message
          }
        })
    }
  }
}
</script>
