<template>
  <div>
    <p class="q-mt-sm">
      <a
        @click.prevent="show = true"
        href=""
      >{{
        $t("label.password_forgotten")
      }}</a>
    </p>
    <q-dialog
      v-model="show"
      persistent
      transition-show="scale"
      transition-hide="scale"
    >
      <q-card class="full-width">
        <q-card-section>
          <q-input
            v-model="email"
            ref="email"
            :label="$t('label.email')"
            :rules="[val => !!val || $t('validators.required')]"
            type="email"
            color="black"
            :error-message="errorMessage"
            :error="error"
          />
        </q-card-section>

        <q-card-actions
          align="right"
          class="bg-white"
        >
          <q-btn
            flat
            :label="$t('cancel')"
            v-close-popup
            rounded
          />
          <q-btn
            unelevated
            rounded
            color="jc-yellow"
            text-color="jc-black"
            :label="$t('ok')"
            @click="submit"
            :loading="loading"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script>
export default {
  name: 'UserPasswordReset',
  data () {
    return {
      show: false,
      loading: false,
      email: null,
      error: false
    }
  },
  computed: {
    errorMessage () {
      return this.$t('validators.not_valid')
    }
  },
  methods: {
    submit () {
      this.error = false
      this.$refs.email.validate()

      if (!this.$refs.email.hasError) {
        this.loading = true
        this.$store.dispatch('user/resetPasswordRequest', this.email)
          .then((r) => {
            // console.log(r)
            this.loading = false
            this.$q.notify({
              message: this.$t('notify.check_your_inbox'),
              actions: [{ icon: 'close', color: 'white' }]
            })
            this.show = false
            this.email = null
            this.error = false
          })
          .catch((e) => {
            // console.log(e)
            if (e.response.status === 400 || e.response.status === 404) {
              this.error = true
            } else {
              this.$bus.emit('notifyError')
            }
            this.loading = false
          })
      }
    }
  }
}
</script>

<style>
</style>
