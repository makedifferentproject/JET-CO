<template>
  <q-page padding class="row justify-center items-center">
    <auth-wrapper
      class="col-12 col-sm-8 col-md-6 col-lg-4 col-xl-3 q-my-lg"
      active-tab="signup"
    >
      <user-sign-up-form
        class="q-mt-md"
        @submit-signup="submit($event)"
        :isLoading="isLoading"
      >
      </user-sign-up-form>
    </auth-wrapper>
  </q-page>
</template>

<script>
import AuthWrapper from 'components/AuthWrapper'
import UserSignUpForm from 'components/UserSignUpForm'
export default {
  name: 'PageUserAuthenticate',
  components: {
    AuthWrapper,
    UserSignUpForm
  },
  meta () {
    return {
      title: this.$t('actions.signUp') + this.$store.getters['meta/appendedTitle']
    }
  },
  preFetch ({ store, redirect }) {
    if (store.getters['user/isAuthenticated']) {
      redirect('/user/profile')
    }
  },
  data () {
    return {
      isLoading: false
    }
  },
  methods: {
    submit (payload) {
      // console.log('signing up', payload)
      this.isLoading = true
      this.$store.dispatch('postItem', {
        url: '/api/clients',
        payload: payload
      })
        .then(r => {
          // console.log(r)
          this.isLoading = false
          if (!r.data.hasEmailConfirmed) {
            this.$q.notify({
              message: this.$t('notify.confirmYourEmail'),
              timeout: 0,
              multiline: true,
              actions: [
                { label: this.$t('actions.close'), color: 'white', handler: () => { /* ... */ } },
                {
                  label: this.$t('send_email'),
                  color: 'primary',
                  handler: () => {
                    // console.log('id user', r.data.id)
                    this.$store.dispatch('fetchItem', {
                      url: '/api/email/invite/' + r.data.id
                    })
                  } }
              ]
            })
          }

          this.$router.push({ name: 'user_authenticate' })
        })
        .catch(e => {
          this.isLoading = false
          if (e.status === 400) {
            this.$q.notify({
              message: this.$t('notify.the_form_is_not_valid'),
              type: 'warning'
            })
          }
        })
    }
  }
}
</script>
