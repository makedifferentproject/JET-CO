<template>
  <q-page
    padding
    class="row justify-center items-center"
  >
    <div class="col-12 col-sm-10 col-md-6 col-lg-4 col-xl-3">
      <div class="jc-card">
        <user-profile />
      </div>
      <div class="text-center">
        <q-btn
          rounded
          color="white"
          text-color="black"
          icon="exit_to_app"
          :label="$t('actions.logout')"
          @click="logout"
        />
      </div>
    </div>
  </q-page>
</template>

<script>
import UserProfile from 'components/UserProfile'
import logoutMixin from 'mixins/logoutMixin'
import { Notify } from 'quasar'
// import { i18n } from 'boot/i18n'

export default {
  name: 'PageUserProfile',
  meta () {
    return {
      title: this.$t('myAccount') + this.$store.getters['meta/appendedTitle']
    }
  },
  preFetch ({ app, store, redirect, currentRoute }) {
    if (!store.getters['user/isAuthenticated']) {
      store.commit('mutate', {
        property: 'routePending',
        value: currentRoute
      })
      Notify.create({
        message: app.i18n.t('notify.you_must_be_authenticated')
      })
      redirect('/user/authenticate')
    }
  },
  async created() {
    if (typeof window !== 'undefined') {
      if (!this.$store.getters['user/isAuthenticated']) {
        await this.$store.commit('mutate', {
          property: 'routePending',
          value: this.$route.currentRoute
        })
        Notify.create({
          message: this.$t('notify.you_must_be_authenticated')
        })
        this.$router.push('/user/authenticate')
      }
    }
  },
  components: {
    UserProfile
  },
  mixins: [logoutMixin]
}
</script>

<style>
</style>
