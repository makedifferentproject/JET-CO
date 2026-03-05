<template>
  <div>
    <div class="row q-gutter-sm justify-center">
      <auth-tab-nav
        :label="$t('actions.logIn')"
        :active="tab === 'login'"
        @click="tab = 'login'"
      />
      <auth-tab-nav
        :label="$t('actions.signUp')"
        :active="tab === 'signup'"
        @click="tab = 'signup'"
      />
    </div>

    <q-tab-panels v-model="tab" animated class="bg-transparent">
      <q-tab-panel name="login">
        <user-login-form
          @submit-login="login($event)"
          :isLoading="isSigning"
          :is-denied="isDenied"
        >
          <template #action>
            <q-btn
              flat
              @click="$store.commit('flightSearch/decrementCurrentStep')"
              color="jc-black"
              :label="$t('label.back')"
              class="q-ml-sm col q-mt-md"
            />
          </template>
        </user-login-form>
      </q-tab-panel>

      <q-tab-panel name="signup">
        <user-sign-up-form
          @submit-signup="signUp($event)"
          :isLoading="isSigningUp"
        >
          <template #action>
            <q-btn
              flat
              @click="$store.commit('flightSearch/decrementCurrentStep')"
              color="jc-black"
              :label="$t('label.back')"
              class="q-ml-sm col q-mt-md"
            />
          </template>
        </user-sign-up-form>
      </q-tab-panel>
    </q-tab-panels>
  </div>
</template>

<script>
import AuthTabNav from 'components/AuthTabNav'
import UserLoginForm from 'components/UserLoginForm'
import UserSignUpForm from 'components/UserSignUpForm'

export default {
  name: 'ReservationStepperAuthenticationStep',
  components: {
    AuthTabNav,
    UserLoginForm,
    UserSignUpForm
  },
  data () {
    return {
      tab: 'login',
      isSigning: false,
      isSigningUp: false,
      isDenied: null
    }
  },
  methods: {
    login (payload) {
      // console.log('login', payload)
      this.isSigning = true
      this.$store.dispatch('user/resetUser')
      this.$store.dispatch('user/login', payload)
        .then((r) => {
          this.isSigning = false
          // console.log('login', r)
          this.$emit('login-success', r.data.token)
        })
        .catch((e) => {
          this.isSigning = false
          if (e.status === 401) {
            this.isDenied = e.data.message
          }
        })
    },
    signUp (payload) {
      // console.log('signup', payload)
      this.isSigningUp = true
      this.$store.dispatch('postItem', {
        url: '/api/clients',
        payload: payload
      })
        .then((r) => {
          return this.$store.dispatch('user/login', {
            username: payload.email,
            password: payload.plainPassword
          })
        })
        .then(r => {
          this.isSigningUp = false

          // console.log(r)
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
          this.$emit('login-success', r.data.token)
        })
        .catch(e => {
          this.isSigningUp = false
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

<style>
</style>
